const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
  .then(() => console.log("✅ Database Connected — collegeDB"))
  .catch(err => console.log("❌ Database Connection Failed:", err.message));

// Routes
const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);

// Root Route
app.get("/", (req, res) => {
  res.json({
    message: "Experiment 10 — CRUD Operations API",
    endpoints: {
      "POST   /api/students":      "Create a new student",
      "GET    /api/students":      "Get all students",
      "GET    /api/students/:id":  "Get student by ID",
      "PUT    /api/students/:id":  "Update student by ID",
      "DELETE /api/students/:id":  "Delete student by ID"
    }
  });
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
