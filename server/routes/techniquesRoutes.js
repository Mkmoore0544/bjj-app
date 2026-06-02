const express = require("express");

const {
  createTechnique,
  getTechniques,
  updateTechnique,
  deleteTechnique,
} = require("../controllers/techniquesController");

const {
  verifyToken,
  verifyAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getTechniques);

router.post("/", verifyToken, verifyAdmin, createTechnique);

router.put("/:id", verifyToken, verifyAdmin, updateTechnique);

router.delete("/:id", verifyToken, verifyAdmin, deleteTechnique);

module.exports = router;