const fs = require("fs");

const readSourceFiles = (filePaths) => {
  const sourceFiles = [];

  for (const filePath of filePaths) {
    const content = fs.readFileSync(filePath, "utf-8");

    sourceFiles.push({
      filePath,
      content,
    });
  }

  return sourceFiles;
};

module.exports = readSourceFiles;