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
