
const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");
const healthRoutes = require("./gateway/health.routes");

const router = express.Router();

// Register the health endpoint
router.use("/", healthRoutes);


const createServiceProxy = (serviceName, target, apiPrefix) => {
  return createProxyMiddleware({
    target,
    changeOrigin: true,

    // Timeout settings
    proxyTimeout: 30000,
    timeout: 35000,

    pathRewrite: (path) => `${apiPrefix}${path}`,

    on: {
      error: (err, req, res) => {
        console.error(
          `[Gateway] ${serviceName} Proxy Error:`,
          err.message
        );

        if (res.headersSent || res.writableEnded) {
          return;
        }

        const isTimeout =
          err.code === "ETIMEDOUT" ||
          err.code === "ESOCKETTIMEDOUT";

        res.statusCode = isTimeout ? 504 : 502;
        res.setHeader("Content-Type", "application/json");

        res.end(
          JSON.stringify({
            success: false,
            message: isTimeout
              ? `${serviceName} service request timed out`
              : `${serviceName} service is currently unavailable`,
            timestamp: new Date().toISOString(),
          })
        );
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

// Codebase Service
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

