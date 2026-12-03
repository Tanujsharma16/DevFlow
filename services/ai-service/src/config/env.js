const dotenv = require("dotenv");

dotenv.config();

const requiredEnvVariables = [
  "GEMINI_API_KEY",
  "GEMINI_MODEL",
  "GEMINI_EMBEDDING_MODEL",
  "QDRANT_URL",
  "QDRANT_COLLECTION",
];

for (const variable of requiredEnvVariables) {
  if (!process.env[variable]) {
    throw new Error(`${variable} is missing from .env file`);
  }
}

module.exports = {
  port: Number(process.env.PORT) || 5003,
  nodeEnv: process.env.NODE_ENV || "development",

  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiModel: process.env.GEMINI_MODEL,
  embeddingModel: process.env.GEMINI_EMBEDDING_MODEL,
  embeddingDimension: Number(process.env.EMBEDDING_DIMENSION) || 768,

  qdrantUrl: process.env.QDRANT_URL,
  qdrantApiKey: process.env.QDRANT_API_KEY || undefined,
  qdrantCollection: process.env.QDRANT_COLLECTION,
};
