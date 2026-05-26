const mongoose = require("mongoose");
const Cart = require("../models/cart");
const Order = require("../models/order");
const Product = require("../models/product");
const { buildCartResponse } = require("./cartService");

const ORDER_STATUS = {
  NEW: "NEW",
  CONFIRMED: "CONFIRMED",
  PREPARING: "PREPARING",
  SHIPPING: "SHIPPING",
  DELIVERED: "DELIVERED",
  CANCELLED: "CANCELLED",
  CANCEL_REQUESTED: "CANCEL_REQUESTED"
};

const STATUS_LABELS = {
  [ORDER_STATUS.NEW]: "Đơn hàng mới",
  [ORDER_STATUS.CONFIRMED]: "Đã xác nhận đơn hàng",
  [ORDER_STATUS.PREPARING]: "Shop đang chuẩn bị hàng",
  [ORDER_STATUS.SHIPPING]: "Đang giao hàng",
  [ORDER_STATUS.DELIVERED]: "Đã giao thành công",
  [ORDER_STATUS.CANCELLED]: "Đã hủy đơn hàng",
  [ORDER_STATUS.CANCEL_REQUESTED]: "Gửi yêu cầu hủy đơn cho shop"
};

const AUTO_CONFIRM_MINUTES = 30;

const createError = (message, statusCode = 400) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const getAutoConfirmAt = (order) =>
  new Date(new Date(order.createdAt).getTime() + AUTO_CONFIRM_MINUTES * 60 * 1000);

const canCancelDirectly = (order) =>
  order.status === ORDER_STATUS.NEW && Date.now() < getAutoConfirmAt(order).getTime();

const buildOrderResponse = (order) => {
  const autoConfirmAt = getAutoConfirmAt(order);

  return {
    id: order._id,
    code: order.code,
    items: order.items,
    shippingInfo: order.shippingInfo,
    paymentMethod: order.paymentMethod,
    subtotal: order.subtotal,
    shippingFee: order.shippingFee,
    total: order.total,
    status: order.status,
    statusLabel: STATUS_LABELS[order.status],
    statusHistory: order.statusHistory,
    cancelReason: order.cancelReason,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt,
    autoConfirmAt,
    canCancel: canCancelDirectly(order) || order.status === ORDER_STATUS.PREPARING,
    cancelMode: order.status === ORDER_STATUS.PREPARING ? "REQUEST" : canCancelDirectly(order) ? "DIRECT" : "NONE",
    timeline: [
      ORDER_STATUS.NEW,
      ORDER_STATUS.CONFIRMED,
      ORDER_STATUS.PREPARING,
      ORDER_STATUS.SHIPPING,
      ORDER_STATUS.DELIVERED
    ].map((status) => ({
      status,
      label: STATUS_LABELS[status],
      done: order.statusHistory.some((item) => item.status === status)
    }))
  };
};

const addStatusHistory = (order, status, note = "") => {
  order.statusHistory.push({
    status,
    label: STATUS_LABELS[status],
    note,
    changedAt: new Date()
  });
};

const autoConfirmOrders = async (userId) => {
  const confirmBefore = new Date(Date.now() - AUTO_CONFIRM_MINUTES * 60 * 1000);
  const orders = await Order.find({
    user: userId,
    status: ORDER_STATUS.NEW,
    createdAt: { $lte: confirmBefore }
  });

  await Promise.all(
    orders.map(async (order) => {
      order.status = ORDER_STATUS.CONFIRMED;
      addStatusHistory(order, ORDER_STATUS.CONFIRMED, "Hệ thống tự động xác nhận sau 30 phút");
      await order.save();
    })
  );
};

const createOrderCode = () => {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `KL${datePart}${randomPart}`;
};

const getCartForCheckout = async (userId) => {
  const cart = await Cart.findOne({ user: new mongoose.Types.ObjectId(userId) }).populate("items.product");

  if (!cart || cart.items.length === 0) {
    throw createError("Cart is empty");
  }

  return cart;
};

const checkout = async (userId, payload) => {
  const { shippingInfo, paymentMethod = "COD" } = payload;

  if (paymentMethod !== "COD") {
    throw createError("This checkout currently requires COD payment");
  }

  if (!shippingInfo?.fullName || !shippingInfo?.phone || !shippingInfo?.address) {
    throw createError("Full name, phone and address are required");
  }

  const cart = await getCartForCheckout(userId);
  const cartData = buildCartResponse(cart);

  for (const item of cart.items) {
    if (!item.product) {
      throw createError("A product in cart no longer exists");
    }

    if (item.quantity > item.product.stock) {
      throw createError(`${item.product.name} only has ${item.product.stock} item(s) left`);
    }
  }

  const orderItems = cart.items.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    slug: item.product.slug,
    image: item.product.images?.[0] || "",
    price: item.product.price,
    quantity: item.quantity
  }));

  const order = await Order.create({
    user: new mongoose.Types.ObjectId(userId),
    code: createOrderCode(),
    items: orderItems,
    shippingInfo: {
      fullName: shippingInfo.fullName,
      phone: shippingInfo.phone,
      address: shippingInfo.address,
      note: shippingInfo.note || ""
    },
    paymentMethod: "COD",
    subtotal: cartData.summary.subtotal,
    shippingFee: cartData.summary.shippingFee,
    total: cartData.summary.total,
    status: ORDER_STATUS.NEW,
    statusHistory: [
      {
        status: ORDER_STATUS.NEW,
        label: STATUS_LABELS[ORDER_STATUS.NEW],
        note: "Khách hàng đặt đơn COD",
        changedAt: new Date()
      }
    ]
  });

  await Promise.all(
    cart.items.map((item) =>
      Product.updateOne(
        { _id: item.product._id },
        {
          $inc: {
            stock: -item.quantity,
            sold: item.quantity
          }
        }
      )
    )
  );

  cart.items = [];
  await cart.save();

  return buildOrderResponse(order);
};

const getOrders = async (userId) => {
  await autoConfirmOrders(userId);
  const orders = await Order.find({ user: new mongoose.Types.ObjectId(userId) }).sort({ createdAt: -1 });
  return orders.map(buildOrderResponse);
};

const getOrderDetail = async (userId, orderId) => {
  await autoConfirmOrders(userId);
  const order = await Order.findOne({
    _id: orderId,
    user: new mongoose.Types.ObjectId(userId)
  });

  if (!order) {
    throw createError("Order not found", 404);
  }

  return buildOrderResponse(order);
};

const cancelOrder = async (userId, orderId, { reason = "" }) => {
  await autoConfirmOrders(userId);
  const order = await Order.findOne({
    _id: orderId,
    user: new mongoose.Types.ObjectId(userId)
  });

  if (!order) {
    throw createError("Order not found", 404);
  }

  if (canCancelDirectly(order)) {
    order.status = ORDER_STATUS.CANCELLED;
    order.cancelReason = reason;
    addStatusHistory(order, ORDER_STATUS.CANCELLED, reason || "Khách hàng hủy trong 30 phút");

    await Promise.all(
      order.items.map((item) =>
        Product.updateOne(
          { _id: item.product },
          {
            $inc: {
              stock: item.quantity,
              sold: -item.quantity
            }
          }
        )
      )
    );

    await order.save();
    return buildOrderResponse(order);
  }

  if (order.status === ORDER_STATUS.PREPARING) {
    order.status = ORDER_STATUS.CANCEL_REQUESTED;
    order.cancelReason = reason;
    order.cancelRequestedAt = new Date();
    addStatusHistory(order, ORDER_STATUS.CANCEL_REQUESTED, reason || "Khách hàng gửi yêu cầu hủy");
    await order.save();
    return buildOrderResponse(order);
  }

  throw createError("This order can no longer be cancelled");
};

module.exports = {
  ORDER_STATUS,
  STATUS_LABELS,
  checkout,
  getOrders,
  getOrderDetail,
  cancelOrder
};
