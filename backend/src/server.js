
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

require("dotenv").config();

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const gatewayRoutes = require("./routes/gateway.routes");

const app = express();

// Security headers
app.use(helmet());

// CORS configuration
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : ["http://localhost:3000", "http://localhost:5173"];

app.use(
  cors({
    origin: allowedOrigins,
  })
);

// Request logging
app.use(logger);

// API rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

// Apply rate limiting to API routes
app.use("/api", apiLimiter);

// Gateway routes
app.use("/api", gatewayRoutes);

// JSON body parser
app.use(express.json({ limit: "2mb" }));

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DevFlow API",
    status: "running",
  });
});

// Health check
app.get("/api/health", (req, res) => {
  res.status(200).json({
    service: "DevFlow API Gateway",
    status: "healthy",
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevFlow API Gateway running on port ${PORT}`);
});
