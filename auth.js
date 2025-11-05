import express from "express";
import db from "../db.js";
const router = express.Router();

router.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const trialEnd = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);
  try {
    await db.run("INSERT INTO users (email, password, trial_end) VALUES (?, ?, ?)", [email, password, trialEnd]);
    res.redirect("/dashboard");
  } catch {
    res.send("Signup failed");
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await db.get("SELECT * FROM users WHERE email=? AND password=?", [email, password]);
  if (!user) return res.send("Invalid credentials");
  res.redirect("/dashboard");
});

export default router;
