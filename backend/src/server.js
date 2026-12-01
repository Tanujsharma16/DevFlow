
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const gatewayRoutes = require("./routes/gateway.routes");

const app = express();

// Common middleware
app.use(cors());
app.use(logger);

// Gateway proxy routes BEFORE JSON body parsing
app.use("/api", gatewayRoutes);

// Body parser for Gateway's own endpoints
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

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`DevFlow API Gateway running on port ${PORT}`);
});
