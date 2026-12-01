const { qdrantCollection, embeddingDimension } = require("../config/env");

const qdrant = require("../config/qdrant");

const initializeCollection = async () => {
  const collections = await qdrant.getCollections();

  const collectionExists = collections.collections.some(
    (collection) => collection.name === qdrantCollection,
  );

  if (collectionExists) {
    console.log(`Qdrant collection "${qdrantCollection}" already exists.`);
    return;
  }

  await qdrant.createCollection(qdrantCollection, {
    vectors: {
      size: embeddingDimension,
      distance: "Cosine",
    },
  });

  console.log(`Qdrant collection "${qdrantCollection}" created.`);
};

const storeCodeChunks = async (chunks) => {
  if (!Array.isArray(chunks) || chunks.length === 0) {
    throw new Error("Chunks must be a non-empty array");
  }

  const points = chunks.map((chunk) => {
    if (!chunk.id || !Array.isArray(chunk.embedding)) {
      throw new Error("Each chunk must have an id and embedding");
    }

    if (chunk.embedding.length !== embeddingDimension) {
      throw new Error("Invalid embedding dimension");
    }

    return {
      id: chunk.id,
      vector: chunk.embedding,
      payload: {
        projectId: chunk.projectId,
        filePath: chunk.filePath,
        content: chunk.content,
        chunkIndex: chunk.chunkIndex,
      },
    };
  });

  await qdrant.upsert(qdrantCollection, {
    wait: true,
    points,
  });

  return {
    storedCount: points.length,
  };
};

module.exports = {
  initializeCollection,
  storeCodeChunks,
};
