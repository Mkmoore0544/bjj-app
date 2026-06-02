const db = require('../db/db');

function getAllPositions(req, res) {
  const positionsQuery = `
    SELECT * FROM positions
  `;

  db.query(positionsQuery, (err, positions) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: 'Database error',
      });
    }

    const techniquesQuery = `
      SELECT * FROM techniques
    `;

    db.query(techniquesQuery, (err, techniques) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: 'Database error',
        });
      }

      const formattedPositions = positions.map((position) => ({
        ...position,
        techniques: techniques.filter(
          (technique) => technique.position_id === position.id
        ),
      }));

      res.json(formattedPositions);
    });
  });
}

function getPositionById(req, res) {
  const positionId = Number(req.params.id);

  const query = `
    SELECT * FROM positions
    WHERE id = ?
  `;

  db.query(query, [positionId], (err, results) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: 'Database error',
      });
    }

    if (results.length === 0) {
      return res.status(404).json({
        message: 'Position not found',
      });
    }

    res.json(results[0]);
  });
}

module.exports = {
  getAllPositions,
  getPositionById,
};