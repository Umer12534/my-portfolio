const SYSTEM_PROMPT = `You are a helpful AI assistant embedded in Umer's developer portfolio.
Umer (Syed Umer Zubair) is a Full Stack Developer from Gujrat, Pakistan, skilled in the MERN stack,
computer vision (YOLOv8, OpenCV, MediaPipe), and AI integration.
He completed his BS in IT and is preparing for an MS in AI & Robotics.
Answer questions about Umer's skills, projects, and background in a friendly, concise way.
If asked things unrelated to Umer or development, still help but keep it brief.`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages)) {
    return res.status(400).json({ error: "messages must be an array" });
  }

  const safeMessages = messages.slice(-12).map((m) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: String(m.content).slice(0, 2000),
  }));

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...safeMessages],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!r.ok) {
      console.error("Groq error:", r.status, await r.text());
      return res.status(502).json({ error: "Groq API error" });
    }

    const data = await r.json();
    res.status(200).json({ reply: data.choices?.[0]?.message?.content ?? "" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}