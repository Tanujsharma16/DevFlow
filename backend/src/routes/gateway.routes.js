
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const router = express.Router();

const createServiceProxy = (serviceName, target, apiPrefix) => {
  return createProxyMiddleware({
    target,
    changeOrigin: true,

    // Forward requests to a consistent internal API path
    pathRewrite: (path) => `${apiPrefix}${path}`,

    // Handle service unavailable / connection errors
    on: {
      error: (err, req, res) => {
        console.error(
          `[Gateway] ${serviceName} Proxy Error:`,
          err.message
        );

        if (!res.headersSent) {
          res.statusCode = 502;
          res.setHeader("Content-Type", "application/json");
        }

        if (!res.writableEnded) {
          res.end(
            JSON.stringify({
              success: false,
              message: `${serviceName} service is currently unavailable`,
              timestamp: new Date().toISOString(),
            })
          );
        }
      },
    },
  });
};

// Project Service
router.use(
  "/projects",
  createServiceProxy(
    "Project",
    process.env.PROJECT_SERVICE_URL || "http://localhost:5001",
    "/api/projects"
  )
);

// Codebase Processing Service
router.use(
  "/codebase",
  createServiceProxy(
    "Codebase",
    process.env.CODEBASE_SERVICE_URL || "http://localhost:5002",
    "/api/codebase"
  )
);

// AI / RAG Service
router.use(
  "/ai",
  createServiceProxy(
    "AI",
    process.env.AI_SERVICE_URL || "http://localhost:5003",
    "/api/ai"
  )
);

module.exports = router;
