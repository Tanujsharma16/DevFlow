require("./config/env");

const { generateQueryEmbedding } = require("./services/embedding.service");

const { searchCodeChunks } = require("./services/retrieval.service");

const testRetrieval = async () => {
  const question = "How does user authentication work?";

  const queryEmbedding = await generateQueryEmbedding(question);

  const results = await searchCodeChunks(
    queryEmbedding,
    "devflow-test-project",
    5,
  );

  console.log("\nSemantic Search Results:");

  console.log(
    JSON.stringify(
      results.map((result) => ({
        filePath: result.filePath,
        score: result.score,
        content: result.content,
      })),
      null,
      2,
    ),
  );
};

testRetrieval().catch((error) => {
  console.error("Retrieval test failed:", error);
  process.exit(1);
});
