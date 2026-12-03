const env = require("../config/env");
const gemini = require("../config/gemini");

const generateDocumentEmbedding = async (content, title = "none") => {
  if (!content || typeof content !== "string") {
    throw new Error("Document content must be a non-empty string");
  }

  const input = `title: ${title} | text: ${content}`;

  const response = await gemini.models.embedContent({
    model: env.embeddingModel,
    contents: input,
    config: {
      outputDimensionality: env.embeddingDimension,
    },
  });

  const embedding = response.embeddings?.[0]?.values;

  if (!embedding || embedding.length !== env.embeddingDimension) {
    throw new Error("Invalid document embedding received from Gemini");
  }

  return embedding;
};

const generateQueryEmbedding = async (question) => {
  if (!question || typeof question !== "string") {
    throw new Error("Question must be a non-empty string");
  }

  const input = `task: code retrieval | query: ${question}`;

  const response = await gemini.models.embedContent({
    model: env.embeddingModel,
    contents: input,
    config: {
      outputDimensionality: env.embeddingDimension,
    },
  });

  const embedding = response.embeddings?.[0]?.values;

  if (!embedding || embedding.length !== env.embeddingDimension) {
    throw new Error("Invalid query embedding received from Gemini");
  }

  return embedding;
};

module.exports = {
  generateDocumentEmbedding,
  generateQueryEmbedding,
};
