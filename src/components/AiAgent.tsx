"use client";

import { Send, Sparkles } from "lucide-react";
import { useRef, useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/profile";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const suggestedQuestions = [
  "What projects has Rahul built?",
  "What is Rahul currently working on?",
  "What are Rahul's core skills?",
  "How can I contact Rahul?",
];

export default function AiAgent() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      setMessages([
        ...nextMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setError("Couldn't reach the AI agent. Please try again.");
    } finally {
      setLoading(false);
      requestAnimationFrame(() => {
        scrollRef.current?.scrollTo({
          top: scrollRef.current.scrollHeight,
          behavior: "smooth",
        });
      });
    }
  }

  return (
    <section id="ai-agent" className="section-shell">
      <SectionHeading
        eyebrow="08 / AI Agent"
        title={`Try ${profile.name.split(" ")[0]} AI`}
        description="Ask a question and get answers grounded in Rahul's actual projects, skills, and experience."
      />

      <Reveal className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white">
        <div className="flex items-center gap-2 border-b border-ink/10 bg-ink px-6 py-4 text-paper">
          <Sparkles size={16} className="text-accent" />
          <span className="text-sm font-semibold tracking-[-0.02em]">
            {profile.name.split(" ")[0]} AI
          </span>
        </div>

        <div
          ref={scrollRef}
          className="flex max-h-[420px] min-h-[220px] flex-col gap-4 overflow-y-auto p-6"
        >
          {messages.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 py-6 text-center">
              <p className="text-sm text-muted">
                Ask me anything about Rahul&apos;s work.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    className="rounded-full border border-ink/15 px-4 py-2 text-xs text-muted transition hover:border-accent hover:text-accent"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto bg-ink text-paper"
                    : "mr-auto bg-[#e8e5df] text-ink"
                }`}
              >
                {message.content}
              </div>
            ))
          )}

          {loading ? (
            <div className="mr-auto max-w-[85%] rounded-2xl bg-[#e8e5df] px-4 py-3 text-sm text-muted">
              Thinking…
            </div>
          ) : null}

          {error ? (
            <div className="mr-auto max-w-[85%] rounded-2xl border border-accent/30 bg-accent/5 px-4 py-3 text-sm text-accent">
              {error}
            </div>
          ) : null}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-3 border-t border-ink/10 p-4"
        >
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about Rahul's projects, skills, or experience..."
            className="flex-1 rounded-full border border-ink/15 bg-paper px-5 py-3 text-sm outline-none transition focus:border-accent"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send message"
            className="button button-dark disabled:opacity-40"
          >
            <Send size={16} />
          </button>
        </form>
      </Reveal>
    </section>
  );
}
