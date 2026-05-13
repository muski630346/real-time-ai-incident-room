const express = require("express");

const {
  addIncidentUpdate,
  getIncidentUpdates
} = require("../controllers/updateController");

const router = express.Router();

router.post("/:incidentId", addIncidentUpdate);

router.get("/:incidentId", getIncidentUpdates);

module.exports = router;