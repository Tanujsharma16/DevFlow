
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const codebaseRoutes = require("./routes/codebase.routes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

// Security and middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use("/api/codebase", codebaseRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    service: "Codebase Processing Service",
    status: "running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Codebase Service running on port ${PORT}`);
});
