
const express = require("express");
const fs = require("fs");
const path = require("path");

const upload = require("../middleware/upload.middleware");
const extractZip = require("../services/extraction.service");
const processCodebase = require("../services/processing.service");

const router = express.Router();

router.post(
  "/upload",
  (req, res, next) => {
    upload.single("file")(req, res, (err) => {
      if (err) {
        const statusCode =
          err.code === "LIMIT_FILE_SIZE" ? 413 : 400;

        return res.status(statusCode).json({
          success: false,
          message: err.message,
        });
      }

      next();
    });
  },
  (req, res) => {
    if (!req.body || !req.body.projectId) {
      if (req.file) {
        fs.unlink(req.file.path, () => {});
      }

      return res.status(400).json({
        success: false,
        message: "Project ID is required.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a ZIP file.",
      });
    }

    const projectId = req.body.projectId;

    if (!/^[a-zA-Z0-9_-]+$/.test(projectId)) {
      fs.unlink(req.file.path, () => {});

      return res.status(400).json({
        success: false,
        message: "Invalid project ID.",
      });
    }

    const destinationPath = path.join(
      __dirname,
      "../../uploads/extracted",
      projectId
    );

    try {
      // Step 1: Extract ZIP
      const extractionResult = extractZip(
        req.file.path,
        destinationPath
      );

      // Step 2: Process extracted codebase
      const processingResult = processCodebase(
        projectId,
        destinationPath
      );

      // Step 3: Return processing results
      res.status(201).json({
        success: true,
        message: "Codebase uploaded and processed successfully.",
        projectId,
        fileName: req.file.filename,
        status: "processed",
        extractedFiles: extractionResult.extractedFiles,
        totalFiles: processingResult.totalFiles,
        totalChunks: processingResult.totalChunks,
        chunks: processingResult.chunks,
      });
    } catch (error) {
      console.error("Codebase processing error:", error.message);

      res.status(400).json({
        success: false,
        message: "Codebase processing failed.",
      });
    }
  }
);

module.exports = router;
