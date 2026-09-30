// Grounded assistant endpoint. The LLM key lives server-side ONLY.
// Every call re-sends the hard anti-hallucination rules plus the selected
// project's verified facts (see lib/knowledge.js rulesTurn). If no key is
// configured, the client falls back to deterministic chips + email.
import { KB, rulesTurn } from "@/lib/knowledge";

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const p = KB.find((k) => k.id === body?.projectId && !k.placeholder);
  if (!p) return Response.json({ error: "unknown_project" }, { status: 400 });

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return Response.json({ error: "unconfigured" }, { status: 503 });

  // Sanitize the short client-kept transcript; cap size and turn count.
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .slice(-14)
    .map((m) => ({
      role: m?.role === "assistant" ? "assistant" : "user",
      content: String(m?.content ?? "").slice(0, 4000),
    }))
    .filter((m) => m.content.trim());
  if (!messages.length || messages[messages.length - 1].role !== "user")
    return Response.json({ error: "bad_request" }, { status: 400 });

  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": key,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL || "claude-haiku-4-5",
      max_tokens: 400,
      system: rulesTurn(p),
      messages,
    }),
  });

  if (!r.ok) return Response.json({ error: "upstream" }, { status: 502 });
  const data = await r.json();
  const text = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("")
    .trim();
  if (!text) return Response.json({ error: "empty" }, { status: 502 });
  return Response.json({ text });
}
