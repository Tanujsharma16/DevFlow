
const express = require("express");
const router = express.Router();

const { getHealth } = require("../../controllers/gateway/health.controller");

router.get("/health", getHealth);

module.exports = router;
