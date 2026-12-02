
const fs = require("fs");
const path = require("path");

// Supported source code and configuration extensions
const SUPPORTED_EXTENSIONS = [
  ".js", ".jsx", ".ts", ".tsx",
  ".py", ".java", ".cpp", ".c", ".h",
  ".cs", ".go", ".rs", ".php", ".rb",
  ".html", ".css", ".json", ".yaml",
  ".yml", ".md",
];

// Directories that should be ignored
const IGNORED_DIRECTORIES = [
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  "vendor",
  "__pycache__",
  ".next",
  ".cache",
];

// Files that should be ignored
const IGNORED_FILES = [
  ".env",
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
];

const filterSourceFiles = (directoryPath) => {
  const sourceFiles = [];

  const scanDirectory = (currentPath) => {
    const items = fs.readdirSync(currentPath, {
      withFileTypes: true,
    });

    for (const item of items) {
      const fullPath = path.join(currentPath, item.name);

      if (item.isDirectory()) {
        if (IGNORED_DIRECTORIES.includes(item.name)) {
          continue;
        }

        scanDirectory(fullPath);
      } else if (item.isFile()) {
        const extension = path.extname(item.name).toLowerCase();

        if (
          SUPPORTED_EXTENSIONS.includes(extension) &&
          !IGNORED_FILES.includes(item.name)
        ) {
          sourceFiles.push(fullPath);
        }
      }
    }
  };

  scanDirectory(directoryPath);

  return sourceFiles;
};

module.exports = filterSourceFiles;
