require("./config/env");

const env = require("./config/env");
const gemini = require("./config/gemini");

const testGemini = async () => {
  const response = await gemini.models.generateContent({
    model: env.geminiModel,
    contents: "Explain what a login function does in two simple sentences.",
  });

  console.log("\nGemini Response:\n");
  console.log(response.text);
};

testGemini().catch((error) => {
  console.error("Gemini generation test failed:", error.message);
  process.exit(1);
});
