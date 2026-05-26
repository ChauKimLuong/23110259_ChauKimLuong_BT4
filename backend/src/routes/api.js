const express = require("express");
const cartController = require("../controllers/cartController");
const orderController = require("../controllers/orderController");
const productController = require("../controllers/productController");
const userController = require("../controllers/userController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/register", userController.register);
router.post("/login", userController.login);
router.get("/user", auth, userController.getUsers);
router.get("/account", auth, userController.getAccount);
router.get("/products", auth, productController.getProducts);
router.get("/products/ranking", auth, productController.getRankingProducts);
router.get("/products/:slug", auth, productController.getProductBySlug);
router.get("/cart", auth, cartController.getCart);
router.post("/cart/items", auth, cartController.addItem);
router.patch("/cart/items/:productId", auth, cartController.updateItem);
router.delete("/cart/items/:productId", auth, cartController.removeItem);
router.delete("/cart", auth, cartController.clearCart);
router.post("/orders/checkout", auth, orderController.checkout);
router.get("/orders", auth, orderController.getOrders);
router.get("/orders/:orderId", auth, orderController.getOrderDetail);
router.patch("/orders/:orderId/cancel", auth, orderController.cancelOrder);

module.exports = router;
