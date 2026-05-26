const orderService = require("../services/orderService");

const handleError = (res, error) =>
  res.status(error.statusCode || 500).json({
    EC: -1,
    EM: error.message || "Server error",
    DT: null
  });

const checkout = async (req, res) => {
  try {
    const data = await orderService.checkout(req.user.id, req.body);
    return res.status(201).json({ EC: 0, EM: "Checkout success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const getOrders = async (req, res) => {
  try {
    const data = await orderService.getOrders(req.user.id);
    return res.status(200).json({ EC: 0, EM: "Get orders success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const getOrderDetail = async (req, res) => {
  try {
    const data = await orderService.getOrderDetail(req.user.id, req.params.orderId);
    return res.status(200).json({ EC: 0, EM: "Get order detail success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

const cancelOrder = async (req, res) => {
  try {
    const data = await orderService.cancelOrder(req.user.id, req.params.orderId, req.body);
    return res.status(200).json({ EC: 0, EM: "Cancel order success", DT: data });
  } catch (error) {
    return handleError(res, error);
  }
};

module.exports = {
  checkout,
  getOrders,
  getOrderDetail,
  cancelOrder
};
