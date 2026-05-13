const db = require("../config/db");

/*
========================
ADD UPDATE
========================
*/

const addIncidentUpdate = (req, res) => {

  const { incidentId } = req.params;

  const {
    message,
    author_name
  } = req.body;

  if (!message || !author_name) {
    return res.status(400).json({
      message: "All fields are required"
    });
  }

  const query = `
    INSERT INTO incident_updates (
      incident_id,
      message,
      author_name
    )
    VALUES (?, ?, ?)
  `;

  db.run(
    query,
    [incidentId, message, author_name],
    function (err) {

      if (err) {
        return res.status(500).json({
          message: "Failed to add update"
        });
      }

      // UPDATE LATEST UPDATE
      db.run(`
        UPDATE incidents
        SET latest_update = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `,
      [message, incidentId]);

      const io = req.app.get("io");

io.emit("newIncidentUpdate", {
  incidentId,
  message,
  author_name
});

res.status(201).json({
  message: "Update added successfully",
  updateId: this.lastID
});

    }
  );

};

/*
========================
GET INCIDENT UPDATES
========================
*/

const getIncidentUpdates = (req, res) => {

  const { incidentId } = req.params;

  const query = `
    SELECT *
    FROM incident_updates
    WHERE incident_id = ?
    ORDER BY created_at ASC
  `;

  db.all(query, [incidentId], (err, rows) => {

    if (err) {
      return res.status(500).json({
        message: "Failed to fetch updates"
      });
    }

    res.status(200).json(rows);

  });

};

module.exports = {
  addIncidentUpdate,
  getIncidentUpdates
};