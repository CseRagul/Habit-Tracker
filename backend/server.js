const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authenticateJWT = require("./middleware/authMiddleware");

const authRoutes = require("./routes/authRoutes");
const habitRoutes = require("./routes/habitRoutes");
const dailyLogRoutes = require("./routes/dailyLogRoute");

const app = express();
connectDB();

app.use(express.json());
app.use(cors({ origin: "http://localhost:3000" }));

app.get("/", (req, res) => res.send("Server is running"));

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitRoutes);
app.use("/api/dailylogs", dailyLogRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
