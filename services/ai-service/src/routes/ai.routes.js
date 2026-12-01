const express = require("express");

const { askAiController } = require("../controllers/ai.controller");

const validateAskRequest = require("../middleware/validateAskRequest");

const router = express.Router();

router.post("/ask", validateAskRequest, askAiController);

module.exports = router;
