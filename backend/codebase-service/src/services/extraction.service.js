
const AdmZip = require("adm-zip");
const fs = require("fs");
const path = require("path");

const extractZip = (zipPath, destinationPath) => {
  // Create destination folder if it doesn't exist
  fs.mkdirSync(destinationPath, { recursive: true });

  // Read ZIP file
  const zip = new AdmZip(zipPath);
  const entries = zip.getEntries();

  // Check every ZIP entry for path traversal
  for (const entry of entries) {
    const safeEntryName = entry.entryName.replace(/\\/g, "/");

    if (path.posix.isAbsolute(safeEntryName)) {
      throw new Error("Unsafe ZIP entry detected.");
    }

    const targetPath = path.resolve(
      destinationPath,
      safeEntryName
    );

    const relativePath = path.relative(
      destinationPath,
      targetPath
    );

    if (
      relativePath.startsWith("..") ||
      path.isAbsolute(relativePath)
    ) {
      throw new Error("Unsafe ZIP entry detected.");
    }
  }

  // Extract ZIP contents
  zip.extractAllTo(destinationPath, true, false);

  return {
    success: true,
    extractedFiles: entries.length,
  };
};

module.exports = extractZip;
