// src/app.js
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authToken = require("../src/middlewares/auth");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",  // frontend URL
  methods: ["GET","POST","PUT","PATCH","DELETE"], // include PATCH
  allowedHeaders: ["Content-Type","Authorization"],
  credentials: true
}));

app.use(express.json());

// Routes
const studentRoutes = require("./routes/studentRoutes/studentSystemRoutes");
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/adminRoutes/adminEndpoints");

app.use("/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/admin",adminRoutes); // protect all admin routes

// Health check
app.get("/", (req, res) => res.send("✅ StudyHub API is running..."));

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ message: "Internal server error" });
});

module.exports = app;
