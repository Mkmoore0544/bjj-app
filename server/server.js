const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const positionsRoutes = require("./routes/positionsRoutes");
const techniquesRoutes = require("./routes/techniquesRoutes");
const progressRoutes = require("./routes/progressRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/positions", positionsRoutes);
app.use("/api/techniques", techniquesRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("BJJ API is running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});