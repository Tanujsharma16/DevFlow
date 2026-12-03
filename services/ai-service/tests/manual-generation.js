require("./config/env");

const env = require("./config/env");
const gemini = require("./config/gemini");

const testGeneration = async () => {
  const response = await gemini.models.generateContent({
    model: env.geminiModel,
    contents: "Explain what a REST API is in two simple sentences.",
  });

  console.log("\nGemini Response:\n");
  console.log(response.text);
};

testGeneration().catch((error) => {
  console.error("Gemini generation test failed:", error.message);
  process.exit(1);
});