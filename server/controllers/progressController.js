const db = require("../db/db");

// GET all progress for one user
const getUserProgress = (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT *
    FROM user_technique_progress
    WHERE user_id = ?
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error("Get progress error:", err);
      return res.status(500).json({ error: "Failed to get progress" });
    }

    res.json(results);
  });
};

// SAVE or UPDATE one technique progress row
const saveTechniqueProgress = (req, res) => {
  const {
    user_id,
    technique_id,
    is_favorite,
    is_completed,
    notes,
  } = req.body;

  const sql = `
    INSERT INTO user_technique_progress
    (
      user_id,
      technique_id,
      is_favorite,
      is_completed,
      notes
    )
    VALUES (?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      is_favorite = VALUES(is_favorite),
      is_completed = VALUES(is_completed),
      notes = VALUES(notes)
  `;

  db.query(
    sql,
    [
      user_id,
      technique_id,
      is_favorite,
      is_completed,
      notes,
    ],
    (err, result) => {
      if (err) {
        console.error("Save progress error:", err);
        return res.status(500).json({ error: "Failed to save progress" });
      }

      res.json({ message: "Progress saved" });
    }
  );
};

module.exports = {
  getUserProgress,
  saveTechniqueProgress,
};