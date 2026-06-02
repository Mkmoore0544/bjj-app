const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  updateUser,
  resetPassword,
  deleteUser,
  getUserProfile,
  updateUserProfile
} = require("../controllers/userController");

router.get("/", getAllUsers);
router.get("/profile/:username", getUserProfile);
router.put("/profile/:username", updateUserProfile);
router.put("/:id", updateUser);
router.put("/:id/reset-password", resetPassword);
router.delete("/:id", deleteUser);

module.exports = router;