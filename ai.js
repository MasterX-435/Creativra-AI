import express from "express";
import OpenAI from "openai";

const router = express.Router();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/generate", async (req, res) => {
  const { topic, tone, platform } = req.body;
  const prompt = `Write a ${tone} caption for a ${platform} post about ${topic}.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 80,
    });
    res.json({ caption: completion.choices[0].message.content });
  } catch (err) {
    res.status(500).json({ error: "AI failed" });
  }
});

export default router;
