import { NextResponse } from "next/server";

import { ALLIED_AXIS_CHAT_SYSTEM_PROMPT } from "@/lib/chat/system-prompt";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

/** Google AI Studio model id for `v1beta` `generateContent` (1.5 ids often 404 on newer API tiers). Override with `GEMINI_MODEL`. */
const DEFAULT_MODEL = "gemini-2.5-flash";
const MAX_HISTORY_MESSAGES = 15;
const MAX_OUTPUT_TOKENS = 180;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Server is missing GEMINI_API_KEY." }, { status: 500 });
  }

  let body: { message?: string; history?: ChatMessage[] };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const message = String(body.message ?? "").trim();
  if (!message) {
    return NextResponse.json({ error: "Message is required." }, { status: 400 });
  }

  const history = Array.isArray(body.history)
    ? normalizeHistoryForGemini(
        body.history
          .filter((entry): entry is ChatMessage => {
            if (!entry || typeof entry !== "object") return false;
            if (entry.role !== "user" && entry.role !== "assistant") return false;
            return typeof entry.content === "string";
          })
          .map((entry) => ({
            role: entry.role,
            content: entry.content.trim(),
          }))
          .filter((entry) => entry.content.length > 0),
      ).slice(-MAX_HISTORY_MESSAGES)
    : [];

  const model = process.env.GEMINI_MODEL?.trim() || DEFAULT_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...history.map((entry) => ({
      role: entry.role === "assistant" ? "model" : "user",
      parts: [{ text: entry.content }],
    })),
    {
      role: "user",
      parts: [{ text: message }],
    },
  ];

  try {
    const geminiResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: ALLIED_AXIS_CHAT_SYSTEM_PROMPT }],
        },
        contents,
        generationConfig: {
          maxOutputTokens: MAX_OUTPUT_TOKENS,
          temperature: 0.3,
          topP: 0.8,
        },
      }),
    });

    if (!geminiResponse.ok) {
      const errorText = await geminiResponse.text();
      console.error("[chat] Gemini error:", errorText);
      return NextResponse.json({ error: "AI service is unavailable right now." }, { status: 502 });
    }

    const data = (await geminiResponse.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("")
        .trim() ?? "";

    if (!reply) {
      return NextResponse.json(
        { error: "No response generated. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("[chat] request failed:", error);
    return NextResponse.json({ error: "Failed to contact AI service." }, { status: 502 });
  }
}

/** Gemini multi-turn contents must start with a user turn; strip leading assistant-only messages (e.g. UI greeting). */
function normalizeHistoryForGemini(entries: ChatMessage[]): ChatMessage[] {
  const trimmed = [...entries];
  while (trimmed.length > 0 && trimmed[0].role === "assistant") {
    trimmed.shift();
  }
  return trimmed;
}
