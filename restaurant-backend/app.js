require("dotenv").config();

const express = require("express");
const cookieParser = require("cookie-parser");
const menuRoutes = require("./routes/menuRoutes");
const authRoutes = require("./routes/authRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Restaurant Backend is healthy"
  });
});

app.get("/", (req, res) => {
  res.json({ success: true, message: "Restaurant Backend API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/menus", menuRoutes);

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use(errorHandler);

module.exports = app;
