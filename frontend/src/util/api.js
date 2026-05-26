import axios from "./axios.customize";

export const registerAPI = (name, email, password) => {
  return axios.post("/register", {
    name,
    email,
    password
  });
};

export const loginAPI = (email, password) => {
  return axios.post("/login", {
    email,
    password
  });
};

export const getUsersAPI = () => {
  return axios.get("/user");
};

export const getAccountAPI = () => {
  return axios.get("/account");
};

export const getProductsAPI = (params = {}) => {
  return axios.get("/products", {
    params
  });
};

export const getProductDetailAPI = (slug) => {
  return axios.get(`/products/${slug}`);
};

export const getRankingProductsAPI = (params = {}) => {
  return axios.get("/products/ranking", {
    params
  });
};

export const getCartAPI = () => {
  return axios.get("/cart");
};

export const addCartItemAPI = (productId, quantity = 1) => {
  return axios.post("/cart/items", {
    productId,
    quantity
  });
};

export const updateCartItemAPI = (productId, quantity) => {
  return axios.patch(`/cart/items/${productId}`, {
    quantity
  });
};

export const removeCartItemAPI = (productId) => {
  return axios.delete(`/cart/items/${productId}`);
};

export const clearCartAPI = () => {
  return axios.delete("/cart");
};

export const checkoutAPI = (payload) => {
  return axios.post("/orders/checkout", payload);
};

export const getOrdersAPI = () => {
  return axios.get("/orders");
};

export const getOrderDetailAPI = (orderId) => {
  return axios.get(`/orders/${orderId}`);
};

export const cancelOrderAPI = (orderId, reason) => {
  return axios.patch(`/orders/${orderId}/cancel`, {
    reason
  });
};
