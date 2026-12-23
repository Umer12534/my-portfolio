import { useState, useRef, useEffect } from "react";
import "./Chat.css";

const BOT_NAME = "Umer's Assistant";

const SUGGESTIONS = [
  "What tech stack does Umer use?",
  "Tell me about his projects",
  "Is he open to work?",
];

function BotIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="3" y="8" width="18" height="13" rx="3" />
      <path d="M8 8V5a4 4 0 0 1 8 0v3" />
      <circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none" />
      <path d="M9 18h6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ strokeWidth = 2.2 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
    </svg>
  );
}

function TypingDots() {
  return (
    <div className="pc-typing">
      <span />
      <span />
      <span />
    </div>
  );
}

function Message({ msg }) {
  const isBot = msg.role === "assistant";
  return (
    <div className={`pc-message-row ${isBot ? "pc-bot-row" : "pc-user-row"}`}>
      {isBot && (
        <div className="pc-avatar">
          <BotIcon />
        </div>
      )}
      <div
        className={`pc-bubble ${isBot ? "pc-bubble-bot" : "pc-bubble-user"}`}
      >
        {msg.content}
      </div>
    </div>
  );
}

export default function PortfolioChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey! I'm Umer's AI assistant. Ask me anything about his skills, projects, or background 👋",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [open, messages]);

  async function sendMessage(text) {
    const userText = (text || input).trim();
    if (!userText || loading) return;

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      // Calls our own serverless function (api/chat.js), which talks to Groq.
      // The API key stays on the server and never reaches the browser.
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error("API error");
      const data = await response.json();
      const reply = data.reply || "Sorry, I couldn't respond.";

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
    } catch {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleKey(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* ── Floating Button ── */}
      <button
        className={`pc-fab ${open ? "pc-fab-active" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <CloseIcon />
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
            <circle cx="12" cy="10" r="1" fill="currentColor" stroke="none" />
            <circle cx="15" cy="10" r="1" fill="currentColor" stroke="none" />
          </svg>
        )}
        {!open && <span className="pc-fab-ping" />}
      </button>

      {/* ── Chat Window ── */}
      <div
        className={`pc-window ${open ? "pc-window-open" : ""}`}
        role="dialog"
        aria-label="Chat with Umer's assistant"
      >
        {/* Header */}
        <div className="pc-header">
          <div className="pc-header-avatar">
            <BotIcon />
          </div>
          <div>
            <p className="pc-header-name">{BOT_NAME}</p>
            <p className="pc-header-status">
              <span className="pc-status-dot" />
              Online
            </p>
          </div>
          <button
            className="pc-close-btn"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Messages */}
        <div className="pc-messages">
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} />
          ))}
          {loading && (
            <div className="pc-message-row pc-bot-row">
              <div className="pc-avatar">
                <BotIcon />
              </div>
              <div className="pc-bubble pc-bubble-bot">
                <TypingDots />
              </div>
            </div>
          )}
          {error && <p className="pc-error">{error}</p>}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions (only at start) */}
        {messages.length === 1 && !loading && (
          <div className="pc-suggestions">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                className="pc-suggestion-chip"
                onClick={() => sendMessage(s)}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="pc-input-row">
          <textarea
            ref={inputRef}
            className="pc-input"
            placeholder="Ask me anything…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            rows={1}
            disabled={loading}
          />
          <button
            className="pc-send-btn"
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            aria-label="Send"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M22 2 11 13" strokeLinecap="round" />
              <path
                d="M22 2 15 22 11 13 2 9l20-7z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
}