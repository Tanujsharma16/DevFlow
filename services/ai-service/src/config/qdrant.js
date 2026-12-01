const { QdrantClient } = require("@qdrant/js-client-rest");

if (!process.env.QDRANT_URL) {
  throw new Error("QDRANT_URL is missing from environment variables");
}

const qdrant = new QdrantClient({
  url: process.env.QDRANT_URL,
  ...(process.env.QDRANT_API_KEY ? { apiKey: process.env.QDRANT_API_KEY } : {}),
});

module.exports = qdrant;
