
const path = require("path");

const generateMetadata = (chunks, projectId) => {
  return chunks.map((chunk, index) => {
    const extension = path.extname(chunk.filePath).toLowerCase();

    const languageMap = {
      ".js": "javascript",
      ".jsx": "javascript",
      ".ts": "typescript",
      ".tsx": "typescript",
      ".py": "python",
      ".java": "java",
      ".cpp": "cpp",
      ".c": "c",
      ".cs": "csharp",
      ".go": "go",
      ".rs": "rust",
      ".php": "php",
      ".rb": "ruby",
      ".html": "html",
      ".css": "css",
      ".json": "json",
      ".yaml": "yaml",
      ".yml": "yaml",
      ".md": "markdown",
    };

    return {
      projectId,
      filePath: chunk.filePath,
      language: languageMap[extension] || "unknown",
      chunkIndex: index,
      content: chunk.content,
      startLine: chunk.startLine,
      endLine: chunk.endLine,
    };
  });
};

module.exports = generateMetadata;
