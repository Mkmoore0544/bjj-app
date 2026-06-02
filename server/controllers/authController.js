const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db/db");

// REGISTER
const register = async (req, res) => {
  try {
    const {
      username,
      password,
      full_name,
      belt_rank,
      academy,
      favorite_position,
      bio,
    } = req.body;

    const checkSql = "SELECT * FROM users WHERE username = ?";

    db.query(checkSql, [username], async (err, results) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Server error" });
      }

      if (results.length > 0) {
        return res.status(400).json({ error: "Username already exists" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const insertSql = `
        INSERT INTO users 
        (
          username, 
          password, 
          role,
          full_name,
          belt_rank,
          academy,
          favorite_position,
          bio
        ) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `;

      db.query(
        insertSql,
        [
          username,
          hashedPassword,
          "user",
          full_name,
          belt_rank,
          academy,
          favorite_position,
          bio,
        ],
        (err, result) => {
          if (err) {
            console.error(err);
            return res.status(500).json({ error: "Registration failed" });
          }

          res.json({
            message: "User registered successfully",
          });
        }
      );
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};

// LOGIN
const login = (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ?";

  db.query(sql, [username], async (err, results) => {
    if (err) {
      console.error("Login error:", err);
      return res.status(500).json({ error: "Server error" });
    }

    if (results.length === 0) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const user = results[0];

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid username or password" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username,
        role: user.role,
      },
      "mysecretkey",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      username: user.username,
      role: user.role,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        full_name: user.full_name,
        belt_rank: user.belt_rank,
        academy: user.academy,
        favorite_position: user.favorite_position,
        bio: user.bio,
      },
    });
  });
};

module.exports = {
  register,
  login,
};