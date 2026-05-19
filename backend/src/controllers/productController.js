const productService = require("../services/productService");

const getProducts = async (req, res) => {
  try {
    const data = await productService.getProducts(req.query);

    return res.status(200).json({
      EC: 0,
      EM: "Get products success",
      DT: data
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      EC: -1,
      EM: error.message || "Server error",
      DT: null
    });
  }
};

const getProductBySlug = async (req, res) => {
  try {
    const data = await productService.getProductBySlug(req.params.slug);

    return res.status(200).json({
      EC: 0,
      EM: "Get product detail success",
      DT: data
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      EC: -1,
      EM: error.message || "Server error",
      DT: null
    });
  }
};

const getRankingProducts = async (req, res) => {
  try {
    const data = await productService.getRankingProducts(req.query);

    return res.status(200).json({
      EC: 0,
      EM: "Get ranking products success",
      DT: data
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      EC: -1,
      EM: error.message || "Server error",
      DT: null
    });
  }
};

module.exports = {
  getProducts,
  getRankingProducts,
  getProductBySlug
};
