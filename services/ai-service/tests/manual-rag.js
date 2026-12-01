require("./config/env");

const { generateRagAnswer } = require("./services/rag.service");

const testRag = async () => {
  const result = await generateRagAnswer(
    "devflow-test-project",
    "How does user authentication work?",
  );

  console.log("\nRAG Answer:\n");
  console.log(result.answer);

  console.log("\nSource Files:\n");
  console.log(JSON.stringify(result.sources, null, 2));
};

testRag().catch((error) => {
  console.error("RAG test failed:", error.message);
  process.exit(1);
});
