import { Router } from "express";
import { logger } from "../lib/logger";

const router = Router();

router.post("/ai/chat", async (req, res) => {
  try {
    const { messages, systemPrompt } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: "messages array is required" });
      return;
    }

    const baseUrl = process.env["AI_INTEGRATIONS_OPENAI_BASE_URL"];
    const apiKey = process.env["AI_INTEGRATIONS_OPENAI_API_KEY"];

    if (!baseUrl || !apiKey) {
      res.status(500).json({ error: "AI integration not configured" });
      return;
    }

    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
          ...messages,
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      logger.error({ error }, "AI API error");
      res.status(500).json({ error: "AI service error" });
      return;
    }

    const data = await response.json();
    const message = data.choices?.[0]?.message?.content ?? "";

    res.json({ message });
  } catch (err) {
    logger.error({ err }, "AI chat error");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
