require("./config/env");

const { randomUUID } = require("crypto");

const { generateDocumentEmbedding } = require("./services/embedding.service");

const { storeCodeChunks } = require("./services/vector.service");

const testVectorStorage = async () => {
  const content = `
    function loginUser(email, password) {
      return authenticate(email, password);
    }
  `;

  const embedding = await generateDocumentEmbedding(content, "auth.js");

  const result = await storeCodeChunks([
    {
      id: randomUUID(),
      projectId: "devflow-test-project",
      filePath: "src/auth.js",
      content,
      chunkIndex: 0,
      embedding,
    },
  ]);

  console.log("Vector storage successful!");
  console.log("Stored chunks:", result.storedCount);
};

testVectorStorage().catch((error) => {
  console.error("Vector storage test failed:", error);
  process.exit(1);
});
