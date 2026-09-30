"use client";
import { useEffect, useRef, useState } from "react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = () => typeof window !== "undefined" && window.matchMedia("(pointer:fine)").matches;

/** Boot sequence: one short run per session, skipped for reduced motion. */
export function Boot({ onDone }) {
  const [gone, setGone] = useState(true);
  const [closing, setClosing] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem("tx-boot") === "1"; } catch {}
    if (reduced() || seen) { done.current(); return; }
    try { sessionStorage.setItem("tx-boot", "1"); } catch {}
    setGone(false);
    const t1 = setTimeout(() => { setClosing(true); done.current(); }, 1150);
    const t2 = setTimeout(() => setGone(true), 1680);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);
  if (gone) return null;
  return (
    <div id="boot" className={closing ? "done" : ""} aria-hidden="true">
      <div className="b-in">
        <div className="b-logo"><i></i>THRETRIX</div>
        <div className="b-line">sys // <b>control room</b> initialising</div>
        <div className="b-line">loading reaction field <b>ok</b></div>
        <div className="b-line">loading knowledge base <b>ok</b> · verified facts only</div>
        <div className="b-line">every project triggers the next <b>→</b></div>
        <div className="b-bar"><i></i></div>
      </div>
    </div>
  );
}

/** Cursor reticle on fine pointers: lags the pointer and opens over interactive elements. */
export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    if (!fine() || reduced()) return;
    const cur = ref.current;
    let tx = -100, ty = -100, cx = -100, cy = -100, shown = false, raf = 0;
    const move = (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; cur.style.opacity = 1; document.body.classList.add("has-cursor"); }
    };
    const over = (e) => cur.classList.toggle("hot", !!e.target.closest("a,button,input,[data-nav],.card"));
    const out = () => { cur.style.opacity = 0; };
    const back = () => { if (shown) cur.style.opacity = 1; };
    const follow = () => { cx += (tx - cx) * 0.35; cy += (ty - cy) * 0.35; cur.style.transform = `translate(${cx}px,${cy}px)`; raf = requestAnimationFrame(follow); };
    addEventListener("pointermove", move); addEventListener("pointerover", over);
    document.addEventListener("mouseleave", out); document.addEventListener("mouseenter", back);
    follow();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", move); removeEventListener("pointerover", over);
      document.removeEventListener("mouseleave", out); document.removeEventListener("mouseenter", back);
      document.body.classList.remove("has-cursor");
    };
  }, []);
  return <div id="cursor" ref={ref} aria-hidden="true"><i className="ring"></i><i className="h"></i><i className="v"></i><i className="dot"></i></div>;
}

/** Tilt: project cards lean toward the pointer, a few degrees at most. */
export function useCardTilt() {
  useEffect(() => {
    if (!fine() || reduced()) return;
    const move = (e) => {
      const card = e.target.closest(".card"); if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
    };
    const out = (e) => { const card = e.target.closest(".card"); if (card && !card.contains(e.relatedTarget)) card.style.transform = ""; };
    document.addEventListener("pointermove", move); document.addEventListener("pointerout", out);
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", out); };
  }, []);
}

/** Headline scramble: resolves out of glyph noise into the text as written. */
export function Scramble({ children, delay = 0, run }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!run || reduced()) return;
    const el = ref.current; if (!el) return;
    const final = el.textContent;
    const glyphs = "ABCDEFGHIKLMNOPRSTUVXYZ0123456789<>/\\|=+*#";
    const rnd = () => glyphs[Math.floor(Math.random() * glyphs.length)];
    const start = performance.now() + 180 + delay, dur = 720;
    let raf = 0;
    el.textContent = final.replace(/\S/g, rnd);
    const frame = (t) => {
      const p = Math.min(1, (t - start) / dur);
      if (p < 0) { raf = requestAnimationFrame(frame); return; }
      const keep = Math.floor(p * final.length);
      el.textContent = final.split("").map((ch, i) => (i < keep || ch === " " ? ch : rnd())).join("");
      if (p < 1) raf = requestAnimationFrame(frame); else el.textContent = final;
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); el.textContent = final; };
  }, [run, delay]);
  return <span data-scramble ref={ref}>{children}</span>;
}
