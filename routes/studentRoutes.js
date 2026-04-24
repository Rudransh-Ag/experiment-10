const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// CREATE — POST /api/students
router.post("/", async (req, res) => {
  try {
    const data = await Student.create(req.body);
    res.status(201).json({
      success: true,
      message: "Student record created successfully",
      data
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Failed to create student",
      error: err.message
    });
  }
});

// READ ALL — GET /api/students
router.get("/", async (req, res) => {
  try {
    const data = await Student.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: data.length,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch students",
      error: err.message
    });
  }
});

// READ SINGLE — GET /api/students/:id
router.get("/:id", async (req, res) => {
  try {
    const data = await Student.findById(req.params.id);
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
    res.json({
      success: true,
      data
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch student",
      error: err.message
    });
  }
});

// UPDATE — PUT /api/students/:id
router.put("/:id", async (req, res) => {
  try {
    const data = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
    res.json({
      success: true,
      message: "Student record updated successfully",
      data
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: "Failed to update student",
      error: err.message
    });
  }
});

// DELETE — DELETE /api/students/:id
router.delete("/:id", async (req, res) => {
  try {
    const data = await Student.findByIdAndDelete(req.params.id);
    if (!data) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }
    res.json({
      success: true,
      message: "Record Deleted Successfully"
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to delete student",
      error: err.message
    });
  }
});

module.exports = router;
