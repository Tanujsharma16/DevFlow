const express = require("express");
const cors = require("cors");
require("dotenv").config();
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const gatewayRoutes = require("./routes/gateway.routes");
const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use("/api", gatewayRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to DevFlow API",
    status: "running",
  });
});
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

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`DevFlow server running on port ${PORT}`);
  });
};

startServer();