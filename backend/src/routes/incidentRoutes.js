const express = require("express");

const {
  createIncident,
  getAllIncidents,
  getSingleIncident,
  updateIncidentStatus
} = require("../controllers/incidentController");

const router = express.Router();

router.post("/", createIncident);

router.get("/", getAllIncidents);

router.get("/:id", getSingleIncident);

router.patch("/:id/status", updateIncidentStatus);

module.exports = router;