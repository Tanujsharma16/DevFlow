
const chunkCode = (sourceFiles, chunkSize = 20) => {
  const chunks = [];

  for (const file of sourceFiles) {
    const lines = file.content.split(/\r?\n/);
    if (lines[lines.length - 1] === "") {
  lines.pop();
}

    for (let i = 0; i < lines.length; i += chunkSize) {
      const chunkLines = lines.slice(i, i + chunkSize);

      chunks.push({
        filePath: file.filePath,
        content: chunkLines.join("\n"),
        startLine: i + 1,
        endLine: Math.min(i + chunkSize, lines.length),
      });
    }
  }

  return chunks;
};

module.exports = chunkCode;
