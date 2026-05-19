const express = require("express");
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

module.exports = router;
