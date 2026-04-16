import express from "express";
import Anthropic from "@anthropic-ai/sdk";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

app.post("/api/review", async (req, res) => {
  const { code, language } = req.body;

  if (!code || typeof code !== "string") {
    return res.status(400).json({ error: "Missing code" });
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return res.status(500).json({ error: "ANTHROPIC_API_KEY is not set. Please add it to your .env.local file." });
  }

  const systemPrompt = `You are a senior staff engineer performing a rigorous code review.
Analyze the submitted ${language} code for:
- Bugs and correctness issues
- Bad practices / code smells
- Security vulnerabilities
- Performance problems
- Readability and maintainability
Be precise. Cite line numbers when possible. Suggest concrete fixes.
Respond ONLY with a valid JSON object — no markdown, no extra text.`;

  const userPrompt = `Review this ${language} code and respond with ONLY this JSON structure:
{
  "overall_score": <0-100>,
  "summary": "<1-2 sentence verdict>",
  "bugs": [
    { "severity": "critical|high|medium|low", "line": "<line or N/A>", "title": "<short title>", "description": "<detail>", "fix": "<suggested fix>" }
  ],
  "improvements": [
    { "title": "<title>", "description": "<actionable suggestion>" }
  ],
  "best_practices": ["<thing done well>"],
  "metrics": {
    "readability": <0-100>,
    "maintainability": <0-100>,
    "security": <0-100>,
    "performance": <0-100>
  }
}

Code to review:
\`\`\`${language}
${code}
\`\`\``;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 2000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    let raw = message.content[0].text.trim();
    raw = raw.replace(/^```[a-z]*\n?/, "").replace(/\n?```$/, "");

    const review = JSON.parse(raw);
    res.json({ review });
  } catch (e) {
    console.error("Review error:", e);
    if (e?.status === 401) return res.status(401).json({ error: "Invalid Anthropic API key." });
    if (e?.status === 429) return res.status(429).json({ error: "Rate limit hit. Please wait and retry." });
    if (e instanceof SyntaxError) return res.status(500).json({ error: "Failed to parse AI response." });
    res.status(500).json({ error: e?.message ?? "Unknown error" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅  API server running at http://localhost:${PORT}`);
});
