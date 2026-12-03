const qdrant = require("../config/qdrant");
const { qdrantCollection } = require("../config/env");

const searchCodeChunks = async (queryEmbedding, projectId, limit = 5) => {
  if (!Array.isArray(queryEmbedding) || queryEmbedding.length === 0) {
    throw new Error("A valid query embedding is required");
  }

  if (!projectId || typeof projectId !== "string") {
    throw new Error("A valid projectId is required");
  }

  const results = await qdrant.query(qdrantCollection, {
    query: queryEmbedding,
    filter: {
      must: [
        {
          key: "projectId",
          match: {
            value: projectId,
          },
        },
      ],
    },
    limit,
    with_payload: true,
    with_vector: false,
  });

  return results.points.map((point) => ({
    id: point.id,
    score: point.score,
    filePath: point.payload.filePath,
    content: point.payload.content,
    chunkIndex: point.payload.chunkIndex,
  }));
};

module.exports = { searchCodeChunks };
