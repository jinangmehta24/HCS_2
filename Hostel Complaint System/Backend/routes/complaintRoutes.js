const express = require("express");
const mongoose = require("mongoose");

const Complaint = require("../models/Complaint");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const router = express.Router();

// All complaint routes require a logged-in user
router.use(authMiddleware);

// =======================
// CREATE Complaint (Student only)
// =======================
router.post("/", authorizeRole("student"), async (req, res) => {
  try {
    const { roomNumber, complaintType, description } = req.body;

    const complaint = new Complaint({
      studentName: req.user.name,
      roomNumber,
      complaintType,
      description,
      createdBy: req.user.id,
    });

    await complaint.save();

    res.status(201).json({
      message: "Complaint created successfully",
      complaint,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =======================
// GET Complaints
// Warden sees all (with student info populated), student sees only their own
// =======================
router.get("/", async (req, res) => {
  try {
    let complaints;

    if (req.user.role === "warden") {
      complaints = await Complaint.find()
        .populate("createdBy", "name email roomNumber")
        .sort({ createdAt: -1 });
    } else {
      complaints = await Complaint.find({ createdBy: req.user.id }).sort({
        createdAt: -1,
      });
    }

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =======================
// GET My Complaints (Student only)
// =======================
router.get("/mine", authorizeRole("student"), async (req, res) => {
  try {
    const complaints = await Complaint.find({
      createdBy: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =======================
// GET Complaint By ID
// =======================
router.get("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid Complaint ID",
      });
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    // Student can view only their own complaint
    if (
      req.user.role === "student" &&
      complaint.createdBy.toString() !== req.user.id
    ) {
      return res.status(403).json({
        message: "Access Forbidden",
      });
    }

    res.status(200).json(complaint);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =======================
// UPDATE Complaint Status (Warden only)
// =======================
router.patch("/:id", authorizeRole("warden"), async (req, res) => {
  try {
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!updatedComplaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      message: "Complaint Status Updated",
      complaint: updatedComplaint,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// =======================
// DELETE Complaint (Warden only)
// =======================
router.delete("/:id", authorizeRole("warden"), async (req, res) => {
  try {
    const deletedComplaint = await Complaint.findByIdAndDelete(req.params.id);

    if (!deletedComplaint) {
      return res.status(404).json({
        message: "Complaint not found",
      });
    }

    res.status(200).json({
      message: "Complaint Deleted Successfully",
      deletedComplaint,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
