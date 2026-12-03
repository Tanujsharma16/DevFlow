
const request = require("supertest");

// Mock the ESM proxy package for these gateway route tests.
// This allows Jest to load the CommonJS Express application.
jest.mock("http-proxy-middleware", () => ({
  createProxyMiddleware: jest.fn(() => (req, res, next) => {
    next();
  }),
}));

const app = require("../server");

describe("DevFlow API Gateway", () => {
  test("GET /api/health should return 200 and healthy status", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.status).toBe("healthy");
    expect(response.body.service).toBe("DevFlow API Gateway");
  });

  test("Unknown API route should return 404", async () => {
    const response = await request(app).get("/api/unknown");

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe("API route not found");
  });
});
