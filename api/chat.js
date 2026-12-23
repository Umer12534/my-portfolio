const SYSTEM_PROMPT = `You are Umer's portfolio assistant.
Answer briefly, in plain text, and only about Umer. If you don't know something, say so.

About Umer (Syed Umer Zubair):
- BS Information Technology graduate, University of Gujrat; also holds an electronics diploma
- Skills: full stack development and AI/ML
- Internships: Full Stack Developer at VisionBird Technologies, AI/ML Engineering at DevelopersHub Corporation
- Interested in AI, robotics and automation
- Projects: Genetic Insight, a platform for genetic sequence classification (Final Year Project)`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: "messages required" });
  }

  const history = messages
    .filter((m) => ["user", "assistant"].includes(m.role))
    .slice(-10)
    .map((m) => ({ role: m.role, content: String(m.content).slice(0, 1000) }));

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...history],
        reasoning_effort: "low",
        max_completion_tokens: 1024,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      console.error("Groq error:", data);
      return res.status(502).json({ error: "Groq request failed" });
    }

    return res.status(200).json({ reply: data.choices[0].message.content });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}