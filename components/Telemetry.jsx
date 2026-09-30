"use client";
import { useEffect, useState } from "react";
import { bg } from "@/lib/bgnet";
import { KB } from "@/lib/knowledge";

/** Live numbers from the reaction engine and the project list. Nothing here is a business metric. */
export default function Telemetry() {
  const [s, setS] = useState({ nodes: 0, fires: 0, pulses: 0, cap: 90 });
  const projects = KB.filter((p) => !p.placeholder).length;
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = () => { if (bg.net) setS(bg.net.stats()); };
    tick();
    if (reduced) return;
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, []);
  return (
    <aside className="telemetry hud" aria-label="Live reaction telemetry">
      <span className="c"></span>
      <div className="t-head"><span className="tag">Reaction field</span><span className="live">live</span></div>
      <div className="t-grid">
        <div className="t-cell"><small>Nodes</small><b>{s.nodes}</b></div>
        <div className="t-cell"><small>Reactions fired</small><b>{s.fires}</b></div>
        <div className="t-cell"><small>Pulses in flight</small><b>{s.pulses}</b>
          <div className="t-bar"><i style={{ width: Math.min(100, Math.round((s.pulses / s.cap) * 100)) + "%" }} /></div>
        </div>
        <div className="t-cell"><small>Projects on record</small><b>{projects}</b></div>
      </div>
      <div className="t-foot">Numbers above come from the animation running behind this page and the project list on the Work page. Nothing here is a business metric.</div>
    </aside>
  );
}
