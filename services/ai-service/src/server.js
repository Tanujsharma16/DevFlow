require("./config/env");

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const env = require("./config/env");
const { initializeCollection } = require("./services/vector.service");

const aiRoutes = require("./routes/ai.routes");
const errorMiddleware = require("./middleware/error.middleware");

const app = express();

// Security middleware
app.use(helmet());

// Request parsing
app.use(express.json({ limit: "1mb" }));

// CORS configuration
app.use(cors());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "DevFlow AI Service",
    status: "healthy",
  });
});

// AI routes
app.use("/api/ai", aiRoutes);

// Centralized error handling
app.use(errorMiddleware);

// Start server after Qdrant initialization
const startServer = async () => {
  try {
    await initializeCollection();

    app.listen(env.port, () => {
      console.log(`DevFlow AI Service running on port ${env.port}`);
    });
  } catch (error) {
    console.error("Failed to start AI Service:", error.message);
    process.exit(1);
  }
};

startServer();
