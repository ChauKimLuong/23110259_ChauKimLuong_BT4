const Product = require("../models/product");
const { categories, products: seedProducts } = require("../data/productSeed");

const buildProductResponse = (product) => ({
  id: product._id,
  slug: product.slug,
  name: product.name,
  category: product.category,
  badge: product.badge,
  price: product.price,
  oldPrice: product.oldPrice,
  stock: product.stock,
  sold: product.sold,
  rating: product.rating,
  isNew: product.isNewProduct,
  isBestSeller: product.isBestSeller,
  tags: product.tags,
  colors: product.colors,
  shortDescription: product.shortDescription,
  description: product.description,
  images: product.images
});

const seedProductsIfEmpty = async () => {
  const totalProducts = await Product.countDocuments();

  if (totalProducts === 0) {
    await Product.insertMany(seedProducts);
    console.log("Product collection seeded");
    return;
  }

  await Promise.all(
    seedProducts.map((product) =>
      Product.updateOne(
        { slug: product.slug },
        {
          $set: {
            isNewProduct: product.isNewProduct
          },
          $unset: {
            isNew: ""
          }
        }
      )
    )
  );
};

const getSortOption = (sortBy) => {
  if (sortBy === "price-asc") return { price: 1 };
  if (sortBy === "price-desc") return { price: -1 };
  if (sortBy === "sold") return { sold: -1 };
  if (sortBy === "new") return { isNewProduct: -1, createdAt: -1 };

  return { isBestSeller: -1, rating: -1, sold: -1 };
};

const getProductSections = async () => {
  const [promotionProducts, latestProducts, bestSellers] = await Promise.all([
    Product.find({ oldPrice: { $gt: 0 } }).sort({ oldPrice: -1 }).limit(3),
    Product.find({ isNewProduct: true }).sort({ createdAt: -1 }).limit(3),
    Product.find({}).sort({ sold: -1 }).limit(3)
  ]);

  return {
    promotionProducts: promotionProducts.map(buildProductResponse),
    latestProducts: latestProducts.map(buildProductResponse),
    bestSellers: bestSellers.map(buildProductResponse)
  };
};

const getProducts = async (query) => {
  const {
    keyword = "",
    category = "all",
    minPrice = 0,
    maxPrice = 3000000,
    inStock,
    tags,
    sortBy = "featured"
  } = query;

  const filter = {
    price: {
      $gte: Number(minPrice) || 0,
      $lte: Number(maxPrice) || 3000000
    }
  };

  if (category !== "all") {
    filter.category = category;
  }

  if (inStock === "true") {
    filter.stock = { $gt: 0 };
  }

  if (tags) {
    filter.tags = {
      $all: Array.isArray(tags) ? tags : String(tags).split(",").filter(Boolean)
    };
  }

  if (keyword.trim()) {
    const keywordRegex = new RegExp(keyword.trim(), "i");
    filter.$or = [
      { name: keywordRegex },
      { shortDescription: keywordRegex },
      { description: keywordRegex },
      { tags: keywordRegex }
    ];
  }

  const [products, total, allProducts, sections] = await Promise.all([
    Product.find(filter).sort(getSortOption(sortBy)),
    Product.countDocuments(filter),
    Product.find({}, "tags"),
    getProductSections()
  ]);

  const availableTags = [...new Set(allProducts.flatMap((product) => product.tags))];

  return {
    products: products.map(buildProductResponse),
    categories,
    availableTags,
    sections,
    meta: {
      total
    }
  };
};

const getProductBySlug = async (slug) => {
  const product = await Product.findOne({ slug });

  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }

  const relatedProducts = await Product.find({
    _id: { $ne: product._id },
    category: product.category
  })
    .sort({ sold: -1 })
    .limit(3);

  return {
    product: buildProductResponse(product),
    relatedProducts: relatedProducts.map(buildProductResponse),
    categories
  };
};

module.exports = {
  seedProductsIfEmpty,
  getProducts,
  getProductBySlug
};
