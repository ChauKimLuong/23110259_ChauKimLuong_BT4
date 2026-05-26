const mongoose = require("mongoose");
const Cart = require("../models/cart");
const Product = require("../models/product");

const createError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const buildCartResponse = (cart) => {
  const items = (cart?.items || [])
    .filter((item) => item.product)
    .map((item) => {
      const product = item.product;
      const itemTotal = product.price * item.quantity;

      return {
        product: {
          id: product._id,
          slug: product.slug,
          name: product.name,
          image: product.images?.[0] || "",
          price: product.price,
          stock: product.stock,
          category: product.category
        },
        quantity: item.quantity,
        itemTotal
      };
    });

  const subtotal = items.reduce((sum, item) => sum + item.itemTotal, 0);

  return {
    items,
    summary: {
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      shippingFee: subtotal > 0 ? 0 : 0,
      total: subtotal
    }
  };
};

const getOrCreateCart = async (userId) => {
  const userObjectId = new mongoose.Types.ObjectId(userId);
  let cart = await Cart.findOne({ user: userObjectId }).populate("items.product");

  if (!cart) {
    cart = await Cart.create({
      user: userObjectId,
      items: []
    });
    cart = await Cart.findById(cart._id).populate("items.product");
  }

  return cart;
};

const getCart = async (userId) => {
  const cart = await getOrCreateCart(userId);
  return buildCartResponse(cart);
};

const addItem = async (userId, { productId, quantity = 1 }) => {
  if (!productId) {
    throw createError("Product is required");
  }

  const addQuantity = Math.max(Number(quantity) || 1, 1);
  const product = await Product.findById(productId);

  if (!product) {
    throw createError("Product not found", 404);
  }

  if (product.stock <= 0) {
    throw createError("Product is out of stock");
  }

  const cart = await getOrCreateCart(userId);
  const existingItem = cart.items.find((item) => item.product._id.toString() === productId);
  const currentQuantity = existingItem?.quantity || 0;
  const nextQuantity = Math.min(currentQuantity + addQuantity, product.stock);

  if (existingItem) {
    existingItem.quantity = nextQuantity;
  } else {
    cart.items.push({
      product: product._id,
      quantity: nextQuantity
    });
  }

  await cart.save();
  const updatedCart = await Cart.findById(cart._id).populate("items.product");
  return buildCartResponse(updatedCart);
};

const updateItem = async (userId, productId, { quantity }) => {
  const nextQuantity = Number(quantity);

  if (!Number.isInteger(nextQuantity) || nextQuantity < 1) {
    throw createError("Quantity must be greater than 0");
  }

  const product = await Product.findById(productId);

  if (!product) {
    throw createError("Product not found", 404);
  }

  if (nextQuantity > product.stock) {
    throw createError(`Only ${product.stock} product(s) left in stock`);
  }

  const cart = await getOrCreateCart(userId);
  const existingItem = cart.items.find((item) => item.product._id.toString() === productId);

  if (!existingItem) {
    throw createError("Product is not in cart", 404);
  }

  existingItem.quantity = nextQuantity;
  await cart.save();
  const updatedCart = await Cart.findById(cart._id).populate("items.product");
  return buildCartResponse(updatedCart);
};

const removeItem = async (userId, productId) => {
  const cart = await getOrCreateCart(userId);
  cart.items = cart.items.filter((item) => item.product._id.toString() !== productId);
  await cart.save();
  const updatedCart = await Cart.findById(cart._id).populate("items.product");
  return buildCartResponse(updatedCart);
};

const clearCart = async (userId) => {
  const cart = await getOrCreateCart(userId);
  cart.items = [];
  await cart.save();
  return buildCartResponse(cart);
};

module.exports = {
  getCart,
  addItem,
  updateItem,
  removeItem,
  clearCart,
  buildCartResponse
};
