import express from "express";
import db from "../db.js";
const router = express.Router();

// Lemon checkout links
router.get("/subscribe/:plan", (req, res) => {
  const plan = req.params.plan;
  let url;
  if (plan === "weekly") url = "https://creatvraai.lemonsqueezy.com/buy/755a3942-97ca-43e4-a894-e3d1fe4f23b4";
  if (plan === "monthly") url = "https://creatvraai.lemonsqueezy.com/buy/324336cc-a47a-46fd-9082-988fb8885855";
  if (plan === "yearly") url = "https://creatvraai.lemonsqueezy.com/buy/b43c7107-81a9-4ab7-8a17-76cc603a6124"
  res.redirect(url);
});

// Webhook to verify payments
router.post("/webhook", async (req, res) => {
  const event = req.body;
  if (event.meta.event_name === "order_created") {
    const email = event.data.attributes.user_email;
    await db.run("UPDATE users SET subscription_status=? WHERE email=?", ["active", email]);
  }
  res.status(200).end();
});

export default router;
