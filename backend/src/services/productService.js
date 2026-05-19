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
  viewCount: product.viewCount,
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

  await Product.bulkWrite(
    seedProducts.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: {
          $set: product,
          $unset: {
            isNew: ""
          }
        },
        upsert: true
      }
    }))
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
    sortBy = "featured",
    page = 1,
    limit = 6
  } = query;
  const currentPage = Math.max(Number(page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(limit) || 6, 1), 24);
  const skip = (currentPage - 1) * pageSize;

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
    Product.find(filter).sort(getSortOption(sortBy)).skip(skip).limit(pageSize),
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
      total,
      page: currentPage,
      limit: pageSize,
      hasMore: skip + products.length < total
    }
  };
};

const getRankingProducts = async (query) => {
  const { type = "best-selling", page = 1, limit = 5 } = query;
  const currentPage = Math.max(Number(page) || 1, 1);
  const pageSize = Math.min(Math.max(Number(limit) || 5, 1), 10);
  const skip = (currentPage - 1) * pageSize;
  const sortOption = type === "most-viewed" ? { viewCount: -1, sold: -1 } : { sold: -1, rating: -1 };
  const cappedTotal = Math.min(await Product.countDocuments(), 10);
  const products =
    skip >= cappedTotal
      ? []
      : await Product.find({})
          .sort(sortOption)
          .skip(skip)
          .limit(Math.min(pageSize, cappedTotal - skip));

  return {
    products: products.map(buildProductResponse),
    meta: {
      total: cappedTotal,
      page: currentPage,
      limit: pageSize,
      hasNextPage: skip + products.length < cappedTotal,
      hasPrevPage: currentPage > 1
    }
  };
};

const getProductBySlug = async (slug) => {
  const product = await Product.findOneAndUpdate(
    { slug },
    {
      $inc: {
        viewCount: 1
      }
    },
    {
      new: true
    }
  );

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
  getRankingProducts,
  getProductBySlug
};
