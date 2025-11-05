import express from "express";
import db from "../db.js";
const router = express.Router();

router.post("/schedule", async (req, res) => {
  const { user_id, caption, time } = req.body;
  await db.run("INSERT INTO posts (user_id, caption, scheduled_time) VALUES (?, ?, ?)", [user_id, caption, time]);
  res.json({ success: true });
});

// Simulate auto-reply
router.post("/reply", async (req, res) => {
  const { comment } = req.body;
  const reply = `Thanks for your comment! 😊`; // You can use AI here later
  res.json({ reply });
});

export default router;
