const db = require("../config/db");

const generateIncidentSummary = require("../services/groqService");

const fallbackSummary = require("../utils/fallbackSummary");

/*
========================
GENERATE AI SUMMARY
========================
*/

const generateAISummary = (req, res) => {

  const { incidentId } = req.params;

  const query = `
    SELECT *
    FROM incident_updates
    WHERE incident_id = ?
    ORDER BY created_at ASC
  `;

  db.all(query, [incidentId], async (err, updates) => {

    if (err) {
      return res.status(500).json({
        message: "Failed to fetch updates"
      });
    }

    try {

      /*
      ========================
      TRY GROQ AI
      ========================
      */

      const summary = await generateIncidentSummary(updates);

      /*
      ========================
      SAVE AI RESULT
      ========================
      */

      db.run(
        `
        INSERT INTO ai_results (
          incident_id,
          type,
          result_text
        )
        VALUES (?, ?, ?)
        `,
        [
          incidentId,
          "summary",
          summary
        ]
      );

      res.status(200).json({
        source: "groq",
        summary
      });

    } catch (error) {

      console.log(error);

      /*
      ========================
      FALLBACK SUMMARY
      ========================
      */

      const summary = fallbackSummary(updates);

      res.status(200).json({
        source: "fallback",
        summary
      });

    }

  });

};

module.exports = {
  generateAISummary
};