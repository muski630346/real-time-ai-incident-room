const db = require("../config/db");

/*
========================
CREATE INCIDENT
========================
*/

const createIncident = (req, res) => {

  const {
    title,
    description,
    priority,
    reporter_name
  } = req.body;

  // VALIDATION
  if (!title || !description || !priority || !reporter_name) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const query = `
    INSERT INTO incidents (
      title,
      description,
      priority,
      reporter_name
    )
    VALUES (?, ?, ?, ?)
  `;

  db.run(
    query,
    [title, description, priority, reporter_name],
    function (err) {

      if (err) {
        return res.status(500).json({
          message: "Failed to create incident",
          error: err.message
        });
      }

      res.status(201).json({
        message: "Incident created successfully",
        incidentId: this.lastID
      });

    }
  );

};

/*
========================
GET ALL INCIDENTS
========================
*/

const getAllIncidents = (req, res) => {

  const query = `
    SELECT *
    FROM incidents
    ORDER BY updated_at DESC
  `;

  db.all(query, [], (err, rows) => {

    if (err) {
      return res.status(500).json({
        message: "Failed to fetch incidents"
      });
    }

    res.status(200).json(rows);

  });

};

/*
========================
GET SINGLE INCIDENT
========================
*/

const getSingleIncident = (req, res) => {

  const { id } = req.params;

  const query = `
    SELECT *
    FROM incidents
    WHERE id = ?
  `;

  db.get(query, [id], (err, row) => {

    if (err) {
      return res.status(500).json({
        message: "Failed to fetch incident"
      });
    }

    if (!row) {
      return res.status(404).json({
        message: "Incident not found"
      });
    }

    res.status(200).json(row);

  });

};

/*
========================
UPDATE STATUS
========================
*/

const updateIncidentStatus = (req, res) => {

  const { id } = req.params;
  const { status } = req.body;

  const allowedStatuses = [
    "Open",
    "Investigating",
    "Resolved"
  ];

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({
      message: "Invalid status"
    });
  }

  const query = `
    UPDATE incidents
    SET status = ?,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  db.run(query, [status, id], function (err) {

    if (err) {
      return res.status(500).json({
        message: "Failed to update status"
      });
    }

    res.status(200).json({
      message: "Status updated successfully"
    });

  });

};

module.exports = {
  createIncident,
  getAllIncidents,
  getSingleIncident,
  updateIncidentStatus
};