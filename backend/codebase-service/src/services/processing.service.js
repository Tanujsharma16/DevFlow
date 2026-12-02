
const filterSourceFiles = require("./filtering.service");
const readSourceFiles = require("./reader.service");
const chunkCode = require("./chunking.service");
const generateMetadata = require("./metadata.service");

const processCodebase = (projectId, extractedPath) => {
  // Step 1: Find supported source files
  const filePaths = filterSourceFiles(extractedPath);

  // Step 2: Read source-code contents
  const sourceFiles = readSourceFiles(filePaths);

  // Step 3: Divide source code into chunks
  const chunks = chunkCode(sourceFiles, 20);

  // Step 4: Generate metadata
  const processedChunks = generateMetadata(chunks, projectId);

  return {
    projectId,
    totalFiles: sourceFiles.length,
    totalChunks: processedChunks.length,
    chunks: processedChunks,
  };
};

module.exports = processCodebase;
