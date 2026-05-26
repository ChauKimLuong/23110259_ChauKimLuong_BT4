const cartService = require("../services/cartService");

const handleError = (res, error) =>
  res.status(error.statusCode || 500).json({
    EC: -1,
    EM: error.message || "Server error",
    DT: null
  });

const getCart = async (req, res) => {
  try {
    const data = await cartService.getCart(req.user.id);
    return res.status(200).json({ EC: 0, EM: "Get cart success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const addItem = async (req, res) => {
  try {
    const data = await cartService.addItem(req.user.id, req.body);
    return res.status(200).json({ EC: 0, EM: "Add cart item success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const updateItem = async (req, res) => {
  try {
    const data = await cartService.updateItem(req.user.id, req.params.productId, req.body);
    return res.status(200).json({ EC: 0, EM: "Update cart item success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const removeItem = async (req, res) => {
  try {
    const data = await cartService.removeItem(req.user.id, req.params.productId);
    return res.status(200).json({ EC: 0, EM: "Remove cart item success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const clearCart = async (req, res) => {
  try {
    const data = await cartService.clearCart(req.user.id);
    return res.status(200).json({ EC: 0, EM: "Clear cart success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  getCart,
  addItem,
  updateItem,
  removeItem,
  clearCart
};
