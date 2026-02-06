require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./src/db");

const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET missing in .env");
}

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use("/auth", authRoutes);
app.use("/api/user", userRoutes);

module.exports = app;
