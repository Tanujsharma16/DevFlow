require("./config/env");

const env = require("./config/env");

const testModels = async () => {
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models",
    {
      headers: {
        "x-goog-api-key": env.geminiApiKey,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Models API failed: ${response.status}`);
  }

  const data = await response.json();

  const models = (data.models || [])
    .filter((model) =>
      model.supportedGenerationMethods?.includes("generateContent"),
    )
    .map((model) => model.name);

  console.log("\nAvailable text-generation models:\n");
  console.log(models.join("\n"));
};

testModels().catch((error) => {
  console.error("Model listing failed:", error.message);
  process.exit(1);
});
