const bcrypt = require("bcryptjs");
const db = require("../db/db");


// GET ALL USERS
const getAllUsers = (req, res) => {
  const sql = "SELECT id, username, role FROM users ORDER BY id ASC";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("Get users error:", err);
      return res.status(500).json({ error: "Server error" });
    }

    res.json(results);
  });
};


// UPDATE USER
const updateUser = (req, res) => {
  const { id } = req.params;
  const { username, role } = req.body;

  const sql = "UPDATE users SET username = ?, role = ? WHERE id = ?";

  db.query(sql, [username, role, id], (err, result) => {
    if (err) {
      console.error("Update user error:", err);
      return res.status(500).json({ error: "Update failed" });
    }

    res.json({ message: "User updated successfully" });
  });
};


// RESET PASSWORD
const resetPassword = async (req, res) => {
  const { id } = req.params;
  const { newPassword } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const sql = "UPDATE users SET password = ? WHERE id = ?";

    db.query(sql, [hashedPassword, id], (err, result) => {
      if (err) {
        console.error("Reset password error:", err);
        return res.status(500).json({ error: "Password reset failed" });
      }

      res.json({ message: "Password reset successfully" });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};


// DELETE USER
const deleteUser = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM users WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Delete user error:", err);
      return res.status(500).json({ error: "Delete failed" });
    }

    res.json({ message: "User deleted successfully" });
  });
};

// GET USER PROFILE
const getUserProfile = (req, res) => {
  const { username } = req.params;

  const sql = `
    SELECT 
      id,
      username,
      role,
      full_name,
      belt_rank,
      academy,
      favorite_position,
      bio
    FROM users
    WHERE username = ?
  `;

  db.query(sql, [username], (err, results) => {
    if (err) {
      console.error("Get profile error:", err);
      return res.status(500).json({ error: "Server error" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(results[0]);
  });
};


// UPDATE USER PROFILE
const updateUserProfile = (req, res) => {
  const { username } = req.params;

  const {
    full_name,
    belt_rank,
    academy,
    favorite_position,
    bio,
  } = req.body;

  const sql = `
    UPDATE users
    SET 
      full_name = ?,
      belt_rank = ?,
      academy = ?,
      favorite_position = ?,
      bio = ?
    WHERE username = ?
  `;

  db.query(
    sql,
    [
      full_name,
      belt_rank,
      academy,
      favorite_position,
      bio,
      username,
    ],
    (err, result) => {
      if (err) {
        console.error("Update profile error:", err);
        return res.status(500).json({ error: "Profile update failed" });
      }

      res.json({ message: "Profile updated successfully" });
    }
  );
};


module.exports = {
  getAllUsers,
  updateUser,
  resetPassword,
  deleteUser,
  getUserProfile,
  updateUserProfile
};