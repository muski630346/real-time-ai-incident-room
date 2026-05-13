const express = require("express");

const {
  generateAISummary
} = require("../controllers/aiController");

const router = express.Router();

router.post("/:incidentId", generateAISummary);

module.exports = router;