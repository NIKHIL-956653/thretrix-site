"use client";
import { useEffect, useRef } from "react";
import { ChainNet } from "@/lib/chain";

const AMBER = [255, 138, 61], AMBER_HOT = [255, 176, 102];
const STEEL = [90, 122, 153], STEEL_HOT = [143, 174, 201];

/** Chain-reaction canvas. Animates only while on screen; static frame under prefers-reduced-motion. */
export default function ChainCanvas({ seed = 1, mini = false, steel = false, className, style, id, onReady }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const net = ChainNet(el, {
      seed, mini,
      accent: steel ? STEEL : AMBER,
      hot: steel ? STEEL_HOT : AMBER_HOT,
    });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => (e.isIntersecting ? net.start() : net.stop())),
      { rootMargin: "60px" }
    );
    io.observe(el);
    if (onReady) onReady(net);
    let t;
    const onResize = () => { clearTimeout(t); t = setTimeout(() => net.rebuild(), 220); };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); net.stop(); window.removeEventListener("resize", onResize); clearTimeout(t); };
  }, [seed, mini, steel]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} id={id} className={className} style={style} aria-hidden="true" />;
}
