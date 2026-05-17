require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const configViewEngine = require("./config/viewEngine");
const homeController = require("./controllers/homeController");
const apiRoutes = require("./routes/api");
const { seedProductsIfEmpty } = require("./services/productService");

const app = express();
const PORT = process.env.PORT || 8080;
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174"
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

configViewEngine(app);

app.get("/", homeController.getHomePage);
app.use("/v1/api", apiRoutes);

const startServer = async () => {
  await connectDB();
  await seedProductsIfEmpty();

  app.listen(PORT, () => {
    console.log(`Backend is running on http://localhost:${PORT}`);
  });
};

startServer();
