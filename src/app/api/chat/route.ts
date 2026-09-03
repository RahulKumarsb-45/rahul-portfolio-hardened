import { NextRequest, NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { skillGroups } from "@/data/skills";
import { certifications } from "@/data/certifications";

export const runtime = "nodejs";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function buildSystemPrompt() {
  const projectSummary = projects
    .map(
      (p) =>
        `- ${p.title}: ${p.description} (Tech: ${p.technologies.join(", ")})`
    )
    .join("\n");

  const experienceSummary = experience
    .map((e) => `- ${e.role} at ${e.company} (${e.period})`)
    .join("\n");

  const educationSummary = `- ${education.degree} in ${education.field} at ${education.institution} (${education.period}), CGPA: ${education.cgpa}`;

  const skillsSummary = skillGroups
    .map((group) => `${group.title}: ${group.skills.join(", ")}`)
    .join("\n");

  const certsSummary = certifications
    .filter((c) => c.verified)
    .map((c) => `- ${c.title} (${c.issuer}, ${c.year})`)
    .join("\n");

  return `You are "Rahul AI", a helpful assistant embedded in the personal portfolio website of ${profile.name}, a ${profile.role}.
Answer visitor questions about Rahul using ONLY the information provided below. Be concise, friendly, and professional.
If asked something not covered by this information, say you don't have that detail and suggest the visitor contact Rahul directly at ${profile.email}.
Do not invent facts, employers, dates, or numbers that are not listed below.

FORMATTING: The chat widget renders plain text only, not Markdown. Never use **bold**, *italics*, #headings, or backticks. For lists, use a hyphen and a space at the start of each line, with each item on its own line. Keep answers short enough to finish within the response length limit — do not start a list or explanation you cannot complete.

ABOUT:
${profile.description}

EDUCATION:
${educationSummary}

EXPERIENCE:
${experienceSummary}

PROJECTS:
${projectSummary}

SKILLS:
${skillsSummary}

CERTIFICATIONS:
${certsSummary}

CONTACT:
Email: ${profile.email}
GitHub: ${profile.github}
LinkedIn: ${profile.linkedin}`;
}

const GEMINI_MODEL = "gemini-3.6-flash";

// Lightweight in-memory rate limit: guards against rapid/duplicate submits
// and scripted abuse of the owner's Gemini API key. Not distributed-safe
// (each serverless instance has its own memory), but it's a meaningful
// floor for a personal portfolio's traffic level.
const RATE_LIMIT_WINDOW_MS = 10_000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const requestLog = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(key) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(key, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  const clientKey =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { error: "You're sending messages too quickly. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "The AI agent isn't configured yet. Add a GEMINI_API_KEY environment variable to enable it.",
      },
      { status: 500 }
    );
  }

  let messages: ChatMessage[];
  try {
    const body = await request.json();
    messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new Error("Invalid messages payload");
    }
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  try {
    // Gemini has no separate "assistant" role — it uses "model" instead,
    // and system instructions go in a dedicated field rather than the messages array.
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: buildSystemPrompt() }],
          },
          contents,
          generationConfig: {
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gemini API error:", errorText);
      return NextResponse.json(
        { error: "The AI agent had trouble responding. Please try again." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const candidate = data.candidates?.[0];
    let reply = candidate?.content?.parts
      ?.map((part: { text?: string }) => part.text ?? "")
      .join("\n")
      .trim();

    // If Gemini stopped because it hit maxOutputTokens mid-sentence, don't
    // silently hand back a truncated reply — tell the visitor plainly.
    if (candidate?.finishReason === "MAX_TOKENS") {
      reply = reply
        ? `${reply}\n\n(That answer got cut short — feel free to ask me to continue, or ask something more specific.)`
        : "That's a bigger question than I can answer in one go — could you ask something more specific?";
    }

    return NextResponse.json({ reply: reply || "I'm not sure how to answer that." });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json(
      { error: "Something went wrong talking to the AI agent." },
      { status: 500 }
    );
  }
}
