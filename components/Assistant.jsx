"use client";
import { useEffect, useRef, useState } from "react";
import { KB, CHIPS, STUDIO_MAIL } from "@/lib/knowledge";

/**
 * Per-project assistant.
 * Layer 1: deterministic quick-question chips, printed straight from the
 *          knowledge base, no AI involved, cannot hallucinate.
 * Layer 2: free text, POSTs to /api/ask, which grounds the LLM in the
 *          selected project's verified facts with hard no-invented-numbers
 *          rules. Degrades to chips + email if the API is unconfigured.
 */
export default function Assistant({ open, projectId, onClose }) {
  const [current, setCurrent] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [turns, setTurns] = useState([]);
  const [busy, setBusy] = useState(false);
  const [aiDead, setAiDead] = useState(false);
  const [input, setInput] = useState("");
  const threadRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const p = projectId ? KB.find((k) => k.id === projectId && !k.placeholder) : null;
    pick(p || null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, projectId]);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  function pick(p) {
    setCurrent(p);
    setTurns([]);
    setBusy(false);
    setInput("");
    setMsgs(
      p
        ? [{ who: "a", text: `You're asking about ${p.name}. I only answer from this project's verified facts, if something wasn't measured, I'll say so instead of guessing.` }]
        : []
    );
  }

  function runChip(i) {
    if (!current) return;
    const c = CHIPS[i];
    setMsgs((m) => [...m, { who: "u", text: c.q }, { who: "a", text: c.f(current), verified: true }]);
  }

  async function askFree() {
    const q = input.trim();
    if (!q || !current || busy || aiDead) return;
    setInput("");
    setBusy(true);
    setMsgs((m) => [...m, { who: "u", text: q }, { who: "a", text: "Thinking…", pending: true }]);
    const nextTurns = [...turns, { role: "user", content: q }];
    try {
      const r = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ projectId: current.id, messages: nextTurns }),
      });
      if (r.status === 503) {
        setAiDead(true);
        setMsgs((m) => m.slice(0, -1));
      } else if (!r.ok) {
        setMsgs((m) => [...m.slice(0, -1), { who: "a", err: true, text: "Something went wrong on the AI side. The quick questions above still work, they don't use AI at all." }]);
      } else {
        const { text } = await r.json();
        setMsgs((m) => [...m.slice(0, -1), { who: "a", text }]);
        setTurns([...nextTurns, { role: "assistant", content: text }].slice(-14));
      }
    } catch {
      setMsgs((m) => [...m.slice(0, -1), { who: "a", err: true, text: "Couldn't reach the assistant. The quick questions above are verified answers, or email " + STUDIO_MAIL + "." }]);
    }
    setBusy(false);
  }

  if (!open) return null;
  const askable = KB.filter((p) => !p.placeholder);

  return (
    <>
      <div id="veil" onClick={onClose} />
      <div id="panel" role="dialog" aria-label="Project assistant">
        <div className="p-head">
          <span className="spark"></span>
          <div className="pt">
            <b>{current ? current.name : "Ask about a project"}</b>
            <small>{current ? "Scoped to this project only" : "Pick one, answers stay verified"}</small>
          </div>
          {current && <button className="swap" onClick={() => pick(null)}>change project</button>}
          <button className="x" onClick={onClose} aria-label="Close">×</button>
        </div>

        {!current ? (
          <div className="picker">
            {[["Thretrix Solutions", "solutions"], ["Thretrix Studios", "studios"]].map(([lab, div]) => (
              <div key={div}>
                <div className="pk-lab">{lab}</div>
                {askable.filter((p) => p.division === div).map((p) => (
                  <button key={p.id} className="pk" onClick={() => pick(p)}>
                    <b>{p.name}</b><span>{p.tag}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="thread" ref={threadRef}>
              {msgs.map((m, i) => (
                <div key={i} className={`msg ${m.who}${m.err ? " err" : ""}`}>
                  {m.text}
                  {m.verified && <span className="vtag">verified · no AI involved</span>}
                </div>
              ))}
            </div>
            <div className="qchips">
              {CHIPS.map((c, i) => (
                <button key={c.q} onClick={() => runChip(i)}>{c.q}</button>
              ))}
            </div>
            <div className="p-note">
              {aiDead
                ? `Live AI isn't configured on this deployment. The quick questions above are verified answers straight from the knowledge base, or email ${STUDIO_MAIL}.`
                : "Free-text answers are AI-generated from verified facts only, it will not guess numbers. Quick questions above skip the AI entirely."}
            </div>
            <div className="p-input">
              <input
                id="assistant-input"
                type="text"
                value={input}
                disabled={busy || aiDead}
                placeholder={aiDead ? "Live AI unavailable here" : "Ask about this project…"}
                autoComplete="off"
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); askFree(); } }}
              />
              <button onClick={askFree} disabled={busy || aiDead}>Ask</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
