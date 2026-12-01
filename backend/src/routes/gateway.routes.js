
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const router = express.Router();

// Project Service
router.use(
  "/projects",
  createProxyMiddleware({
    target:
      process.env.PROJECT_SERVICE_URL || "http://localhost:5001",
    changeOrigin: true,
    pathRewrite: {
      "^/": "/api/projects/",
    },
  })
);

// Codebase Service
router.use(
  "/codebase",
  createProxyMiddleware({
    target:
      process.env.CODEBASE_SERVICE_URL || "http://localhost:5002",
    changeOrigin: true,
  })
);

// AI Service
router.use(
  "/ai",
  createProxyMiddleware({
    target:
      process.env.AI_SERVICE_URL || "http://localhost:5003",
    changeOrigin: true,
  })
);

module.exports = router;
