const express = require("express");
const router = express.Router();

const Batch = require("../models/Batch");
const Session = require("../models/Session");
const Attendance = require("../models/Attendance");
const auth = require("../middleware/auth");

// ✅ INSTITUTION SUMMARY
router.get("/:id/summary", auth(["manager", "institution"]), async (req, res) => {
  try {
    const institutionId = req.params.id;

    // 🔹 Get batches under this institution
    const batches = await Batch.find({ institution_id: institutionId });

    const batchIds = batches.map(b => b._id);

    // 🔹 Get sessions under these batches
    const sessions = await Session.find({
      batch_id: { $in: batchIds }
    });

    const sessionIds = sessions.map(s => s._id);

    // 🔹 Get attendance
    const attendance = await Attendance.find({
      session_id: { $in: sessionIds }
    });

    // 🔹 Calculate stats
    const total = attendance.length;
    const present = attendance.filter(a => a.status === "present").length;
    const absent = attendance.filter(a => a.status === "absent").length;
    const late = attendance.filter(a => a.status === "late").length;

    res.json({
      total,
      present,
      absent,
      late
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;