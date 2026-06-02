const express = require('express');
const {
  getAllPositions,
  getPositionById,
} = require('../controllers/positionsController');

const router = express.Router();

router.get('/', getAllPositions);
router.get('/:id', getPositionById);

module.exports = router;