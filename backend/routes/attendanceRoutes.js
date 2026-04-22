const express = require("express");
const router = express.Router();
const Attendance = require("../models/Attendance");
const auth = require("../middleware/auth");


// ✅ GET attendance by session
router.get("/:sessionId", auth(["trainer"]), async (req, res) => {
  try {
    const { sessionId } = req.params;

    const attendance = await Attendance.find({ session_id: sessionId })
      .populate("student_id", "name email");

    res.json(attendance);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
router.post("/mark", auth(["student"]), async (req, res) => {
  const attendance = await Attendance.create({
    ...req.body,
    student_id: req.user.id
  });

  

  res.json(attendance);
});

module.exports = router;