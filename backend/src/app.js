const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const aiRoutes = require("./routes/aiRoutes");
const app = express();
const incidentRoutes = require("./routes/incidentRoutes");
const updateRoutes = require("./routes/updateRoutes");
app.use(cors());
app.use(express.json());
app.use("/api/incidents", incidentRoutes);
app.use("/api/updates", updateRoutes);
app.use("/api/ai", aiRoutes);
/*
========================
CREATE TABLES
========================
*/

db.serialize(() => {

  // INCIDENTS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS incidents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      priority TEXT NOT NULL,
      status TEXT DEFAULT 'Open',
      reporter_name TEXT NOT NULL,
      latest_update TEXT DEFAULT '',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // INCIDENT UPDATES TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS incident_updates (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      incident_id INTEGER NOT NULL,
      message TEXT NOT NULL,
      author_name TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (incident_id) REFERENCES incidents(id)
    )
  `);

  // AI RESULTS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS ai_results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      incident_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      result_text TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (incident_id) REFERENCES incidents(id)
    )
  `);

});

app.get("/", (req, res) => {
  res.send("Incident Room API Running");
});

module.exports = app;