const express = require("express");
const router = express.Router();

const {
  getUserProgress,
  saveTechniqueProgress,
} = require("../controllers/progressController");

const {
  verifyToken,
} = require("../middleware/authMiddleware");

router.get("/:userId", verifyToken, getUserProgress);

router.post("/", verifyToken, saveTechniqueProgress);

module.exports = router;