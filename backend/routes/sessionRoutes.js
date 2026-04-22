const express = require("express");
const router = express.Router();
const Session = require("../models/Session");
const auth = require("../middleware/auth");

// ✅ CREATE SESSION
router.post("/", auth(["trainer"]), async (req, res) => {
  try {
    const session = await Session.create({
      ...req.body,
      trainer_id: req.user.id
    });
    res.json(session);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET SESSIONS
router.get("/", auth(["student", "trainer"]), async (req, res) => {
  const sessions = await Session.find();
  res.json(sessions);
});

module.exports = router;