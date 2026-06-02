const db = require("../db/db");

function getTechniques(req, res) {
  const query = "SELECT * FROM techniques";

  db.query(query, (err, results) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Database error",
      });
    }

    res.json(results);
  });
}

function createTechnique(req, res) {
  const {
    position_id,
    name,
    category,
    difficulty,
    details,
  } = req.body;

  const query = `
    INSERT INTO techniques
    (position_id, name, category, difficulty, details)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    query,
    [position_id, name, category, difficulty, details],
    (err, result) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          message: "Database error",
        });
      }

      res.status(201).json({
        message: "Technique created",
        techniqueId: result.insertId,
      });
    }
  );
}

function updateTechnique(req, res) {
  const { id } = req.params;

  const {
    position_id,
    name,
    category,
    difficulty,
    details,
  } = req.body;

  const query = `
    UPDATE techniques
    SET
      position_id = ?,
      name = ?,
      category = ?,
      difficulty = ?,
      details = ?
    WHERE id = ?
  `;

  db.query(
    query,
    [position_id, name, category, difficulty, details, id],
    (err) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          message: "Database error",
        });
      }

      res.json({
        message: "Technique updated",
      });
    }
  );
}

function deleteTechnique(req, res) {
  const { id } = req.params;

  const query = "DELETE FROM techniques WHERE id = ?";

  db.query(query, [id], (err) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Database error",
      });
    }

    res.json({
      message: "Technique deleted",
    });
  });
}

module.exports = {
  getTechniques,
  createTechnique,
  updateTechnique,
  deleteTechnique,
};