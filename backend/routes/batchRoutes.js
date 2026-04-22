const express = require("express");
const router = express.Router();
const Batch = require("../models/Batch");
const auth = require("../middleware/auth");
const Attendance = require("../models/Attendance");
const Session = require("../models/Session");

// 🔹 Batch Summary
router.get("/:id/summary", auth(["institution"]), async (req, res) => {
  try {
    const batchId = req.params.id;

    // Get sessions of this batch
    const sessions = await Session.find({ batch_id: batchId });

    const sessionIds = sessions.map(s => s._id);

    // Get attendance records
    const attendance = await Attendance.find({
      session_id: { $in: sessionIds }
    });

    // Calculate stats
    const totalStudents = attendance.length;
    const present = attendance.filter(a => a.status === "present").length;
    const absent = attendance.filter(a => a.status === "absent").length;
    const late = attendance.filter(a => a.status === "late").length;

    res.json({
      totalStudents,
      present,
      absent,
      late
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
// CREATE BATCH
router.post("/", auth(["trainer", "institution"]), async (req, res) => {
  const batch = await Batch.create(req.body);
  res.json(batch);
});

// GET ALL BATCHES
router.get("/", auth(["trainer", "institution"]), async (req, res) => {
  const batches = await Batch.find();
  res.json(batches);
});
module.exports = router;