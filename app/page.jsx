"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { HomeView, WorkView, ServicesView, AboutView, ContactView } from "@/components/Views";
import Assistant from "@/components/Assistant";
import Reader from "@/components/Reader";
import ChainCanvas from "@/components/ChainCanvas";
import { Boot, Cursor } from "@/components/Chrome";
import { bg } from "@/lib/bgnet";

const VIEWS = ["home", "work", "services", "about", "contact"];

export default function Page() {
  const [view, setView] = useState("home");
  const [assistant, setAssistant] = useState({ open: false, projectId: null });
  const [readme, setReadme] = useState(null);
  const [booted, setBooted] = useState(false);
  const [wipe, setWipe] = useState("");
  const wiping = useRef(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (VIEWS.includes(h)) setView(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("inner", view !== "home");
  }, [view]);

  useEffect(() => {
    if (booted) document.body.classList.add("booted");
  }, [booted]);

  const swap = useCallback((v) => {
    setView(v);
    try { history.replaceState(null, "", "#" + v); } catch {}
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const go = useCallback((v) => {
    if (!VIEWS.includes(v)) v = "home";
    if (v === view) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (reduced || wiping.current || !booted) { swap(v); return; }
    wiping.current = true;
    setWipe("in");
    setTimeout(() => {
      swap(v);
      setWipe("out");
      setTimeout(() => { setWipe(""); wiping.current = false; }, 440);
    }, 400);
  }, [view, reduced, booted, swap]);

  const openAsk = (projectId) => setAssistant({ open: true, projectId });

  return (
    <>
      <Boot onDone={() => setBooted(true)} />
      <div id="wipe" className={wipe} aria-hidden="true" />
      <Cursor />

      {/* backdrop: glowing orbs, grid, the reaction field, light sweep, vignette and grain */}
      <div id="orbs" aria-hidden="true"><i className="o1"></i><i className="o2"></i><i className="o3"></i></div>
      <div id="grid" aria-hidden="true" />
      <ChainCanvas id="bgfx" seed={2026} onReady={(net) => { bg.net = net; }} />
      <div id="sweep" aria-hidden="true" />
      <div id="vig" aria-hidden="true" />
      <div id="grain" aria-hidden="true" />

      <nav>
        <button className="logo" onClick={() => go("home")} aria-label="Thretrix home">
          <i></i><b>THRETRIX</b>
        </button>
        <div className="navlinks" role="navigation">
          {VIEWS.map((v, i) => (
            <button key={v} data-i={String(i + 1).padStart(2, "0")} className={view === v ? "on" : ""} onClick={() => go(v)}>
              {v[0].toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      <main>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={view}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {view === "home" && <HomeView go={go} booted={booted} />}
            {view === "work" && <WorkView onAsk={openAsk} onReadme={setReadme} />}
            {view === "services" && <ServicesView />}
            {view === "about" && <AboutView />}
            {view === "contact" && <ContactView />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer>
        <b>THRETRIX</b>
        <span>Solutions and Studios. Every project triggers the next.</span>
        <span>© 2026 Thretrix · UAE · worldwide · <a href="/privacy-policy.html">Privacy Policy</a></span>
      </footer>

      <button id="fab" onClick={() => openAsk(null)}>
        <span className="spark"></span>Ask AI about the work
      </button>

      <Reader projectId={readme} onClose={() => setReadme(null)} />
      <Assistant
        open={assistant.open}
        projectId={assistant.projectId}
        onClose={() => setAssistant({ open: false, projectId: null })}
      />
    </>
  );
}
