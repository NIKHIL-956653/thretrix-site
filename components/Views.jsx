"use client";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ChainCanvas from "@/components/ChainCanvas";
import Telemetry from "@/components/Telemetry";
import { Scramble, useCardTilt } from "@/components/Chrome";
import { KB, LAB, SERVICES, FEATURED } from "@/lib/knowledge";

/* Scroll reveal: clip from the left plus a lift, played once, respects reduced motion */
function Reveal({ children, className }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18, clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* Appear: plays on mount. Used where content is swapped by a filter, so it can
   never be left invisible waiting for a scroll that already happened. */
function Appear({ children, className }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18, clipPath: "inset(0 100% 0 0)" }}
      animate={{ opacity: 1, y: 0, clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------------- HOME ---------------- */
export function HomeView({ go, booted }) {
  const reduced = useReducedMotion();
  const rise = (i) => ({
    initial: reduced ? false : { opacity: 0, y: 12 },
    animate: booted ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.6, delay: 0.05 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
  });
  return (
    <div>
      <div id="hero">
        <div className="wrap" style={{ width: "100%" }}>
          <div className="hero-grid">
            <div className="hero-inner">
              <motion.div className="kicker" {...rise(0)}>Thretrix / Solutions + Studios</motion.div>
              <motion.h1 {...rise(1)}>
                <Scramble run={booted} delay={0}>Every project</Scramble><br />
                <Scramble run={booted} delay={140}>triggers</Scramble>{" "}
                <em><Scramble run={booted} delay={280}>the next.</Scramble></em>
              </motion.h1>
              <motion.p className="hero-sub" {...rise(2)}>
                The studio of Nikhil Chandra. AI systems and platforms under <strong>Solutions</strong>,
                games and art under <strong>Studios</strong>. Measured honestly.
              </motion.p>
              <motion.div className="hero-cta" {...rise(3)}>
                <button className="btn primary" onClick={() => go("work")}>See the work</button>
                <button className="btn ghost" onClick={() => go("contact")}>Start a project</button>
              </motion.div>
              <motion.p className="hero-note" {...rise(3)}>
                A number appears on this site only if it was measured. Projects without results say so, and so does the assistant on every card.
              </motion.p>
            </div>
            <Telemetry />
          </div>
        </div>
      </div>

      <Reveal className="strip">
        <div className="wrap">
          <div className="strip-grid">
            <div className="cell"><small>01</small><b>Build</b><p>AI and LLM systems: RAG pipelines, multi-agent workflows, evaluation harnesses.</p></div>
            <div className="cell"><small>02</small><b>See</b><p>Computer vision: detection and image-analysis pipelines, tiled small-object inference.</p></div>
            <div className="cell"><small>03</small><b>Ship</b><p>MLOps and DevOps: containers, orchestration, IaC, cloud deployment that holds.</p></div>
            <div className="cell"><small>04</small><b>Design</b><p>Product and web: sites and product UIs, end to end, from idea to live URL.</p></div>
          </div>
        </div>
      </Reveal>

      <section>
        <Reveal className="wrap">
          <div className="sec-head"><span className="tag">Manifest</span><h2>Selected work, <em>both divisions</em></h2></div>
          <div className="tease-grid">
            {FEATURED.map((id) => {
              const p = KB.find((k) => k.id === id);
              const steel = p.division === "studios";
              return (
                <button key={id} className={`tease ${steel ? "steel" : ""}`} onClick={() => go("work")}>
                  <div className="tt"><h4>{p.name}</h4><p>{p.tag}</p></div>
                  <span className="tdiv">{steel ? "Thretrix Studios" : "Thretrix Solutions"}</span>
                  <span className="tdot"></span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </section>

      <section className="cta-band">
        <Reveal className="wrap">
          <div className="inner hud">
            <span className="c"></span>
            <h2>Have something worth <em>setting off?</em></h2>
            <p className="lede">One conversation is usually enough to know whether it should exist, and what it takes to ship it.</p>
            <button className="btn primary" onClick={() => go("contact")}>Get in touch</button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

/* ---------------- WORK ---------------- */
function ProjectCard({ p, i, onAsk, onReadme }) {
  const steel = p.division === "studios";
  const idx = <span className="idx">{String(i + 1).padStart(2, "0")}</span>;
  if (p.placeholder) {
    return (
      <article className={`card placeholder ${steel ? "steel" : ""}`}>
        <div className="thumb"><ChainCanvas seed={p.seed} mini steel={steel} />{idx}</div>
        <div className="card-body">
          <div className="card-top"><h4>{p.name}</h4></div>
          <p className="soon">Details coming soon.</p>
        </div>
      </article>
    );
  }
  return (
    <article className={`card ${steel ? "steel" : ""}`} id={`card-${p.id}`}>
      <div className="thumb">
        <ChainCanvas seed={p.seed} mini steel={steel} />
        {idx}
        {p.status && <span className="status">{p.status}</span>}
      </div>
      <div className="card-body">
        <div className="card-top"><h4>{p.name}</h4><span className="tagline">{p.tag}</span></div>
        <p className="desc">{p.desc}</p>
        <div className="chiprow">{p.tech.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        <div className={`evalline ${p.metrics ? "measured" : ""}`}>
          {p.metrics ? "Measured result on record" : "Not formally evaluated"}
        </div>
        <div className="card-foot">
          {p.links?.live && <a className="mini-link" href={p.links.live} target="_blank" rel="noopener noreferrer">Live ↗</a>}
          {p.links?.code && <a className="mini-link" href={p.links.code} target="_blank" rel="noopener noreferrer">Code ↗</a>}
          {p.email && <a className="mini-link mail" href={`mailto:${p.email}`}>{p.email}</a>}
          <button className="mini-link" onClick={() => onReadme(p.id)}>README</button>
          <button className="askbtn" onClick={() => onAsk(p.id)}>Ask AI about this</button>
        </div>
      </div>
    </article>
  );
}

/* Search matches word starts in name, tagline, description, group and tech. */
const HAY = new Map(
  KB.map((p) => [p.id, [p.name, p.tag, p.desc || "", p.group, p.division, ...(p.tech || [])].join(" ").toLowerCase()])
);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function matches(id, q) {
  if (!q) return true;
  const t = HAY.get(id) || "";
  return q.split(/\s+/).every((w) => new RegExp("(^|[^a-z0-9])" + escapeRe(w)).test(t));
}

function Division({ division, visible, onAsk, onReadme }) {
  const groups = [...new Set(KB.filter((p) => p.division === division).map((p) => p.group))];
  return groups.map((g) => {
    const items = KB.filter((p) => p.division === division && p.group === g && visible.has(p.id));
    if (!items.length) return null;
    return (
      <div key={g}>
        <div className="group-label">{g}</div>
        <div className="cards">
          {items.map((p, i) => <ProjectCard key={p.id} p={p} i={i} onAsk={onAsk} onReadme={onReadme} />)}
        </div>
      </div>
    );
  });
}

export function WorkView({ onAsk, onReadme }) {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  useCardTilt();

  const real = useMemo(() => KB.filter((p) => !p.placeholder), []);
  const counts = useMemo(() => ({
    all: real.length,
    solutions: real.filter((p) => p.division === "solutions").length,
    studios: real.filter((p) => p.division === "studios").length,
  }), [real]);

  const query = q.trim().toLowerCase();
  const visible = useMemo(
    () => new Set(real.filter((p) => (tab === "all" || p.division === tab) && matches(p.id, query)).map((p) => p.id)),
    [real, tab, query]
  );

  const divVisible = (d) => (tab === "all" || tab === d) && real.some((p) => p.division === d && visible.has(p.id));

  return (
    <section>
      <div className="wrap">
        <div className="sec-head"><span className="tag">02 // Work</span><h2>Two divisions, <em>one chain</em></h2></div>
        <p className="lede">
          Everything below is real and current. Where a result was measured, the number is shown.
          Where it wasn&apos;t, the card says so, and the assistant on each card follows the same rule.
        </p>

        <div className="worktools" role="toolbar" aria-label="Filter projects">
          <div className="tabs" role="tablist">
            {[["all", "All"], ["solutions", "Solutions"], ["studios", "Studios"]].map(([k, label]) => (
              <button key={k} role="tab" data-tab={k} aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>
                {label} <i>{counts[k]}</i>
              </button>
            ))}
          </div>
          <label className="search">
            <span className="tag">Find</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, tech, keyword…" autoComplete="off" aria-label="Search projects" />
            {q && <button type="button" aria-label="Clear search" onClick={() => setQ("")}>×</button>}
          </label>
          <div className="count mono">
            {visible.size} of {real.length}{query ? ` match “${q.trim()}”` : ""}
          </div>
        </div>
        {visible.size === 0 && (
          <p className="noresult mono">No project matches that. Try a technology name like RAG, YOLO or PixiJS.</p>
        )}

        {divVisible("solutions") && (
          <Appear className="division">
            <div className="div-head">
              <span className="divtag">01 / AI systems, products, platforms</span>
              <h3>Thretrix Solutions</h3>
              <p>Applied AI/ML and full-stack engineering, from safety platforms to retrieval pipelines and vision systems.</p>
            </div>
            <Division division="solutions" visible={visible} onAsk={onAsk} onReadme={onReadme} />
          </Appear>
        )}

        {divVisible("studios") && (
          <Appear className="division steel">
            <div className="div-head">
              <span className="divtag">02 / Entertainment, games, art</span>
              <h3>Thretrix Studios</h3>
              <p>Things built to be played, shared and felt. Same engineering, different fuel.</p>
            </div>
            <Division division="studios" visible={visible} onAsk={onAsk} onReadme={onReadme} />
          </Appear>
        )}

        {!query && tab !== "studios" && (
          <Appear className="lab hud">
            <span className="c"></span>
            <h3>In the lab</h3>
            <p>In progress, not yet pushed. The figures on older resume versions for these are claims, not portfolio-verified measurements, so no numbers are shown or promised here.</p>
            <ul>
              {LAB.map((l) => (
                <li key={l.name}><b>{l.name}</b>{l.note}<br /><i>{l.claim}</i></li>
              ))}
            </ul>
          </Appear>
        )}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
export function ServicesView() {
  return (
    <section>
      <div className="wrap">
        <div className="sec-head"><span className="tag">03 // Services</span><h2>Four ways <em>to engage</em></h2></div>
        <p className="lede">Each one ships something you can run, inspect and keep.</p>
        <div className="svc-list">
          {SERVICES.map((s) => (
            <div className="svc" key={s.n}>
              <div className="num">{s.n}</div>
              <div>
                <h3>{s.t}</h3>
                <div className="chiprow">{s.chips.map((c) => <span className="chip" key={c}>{c}</span>)}</div>
              </div>
              <p className="what">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */
export function AboutView() {
  return (
    <section>
      <div className="wrap">
        <div className="sec-head"><span className="tag">04 // About</span><h2>Behind <em>the spark</em></h2></div>
        <div className="about-grid">
          <div className="about-copy">
            <p><strong>Thretrix</strong> is the independent studio of <strong>Nikhil Chandra (Nirun)</strong>, an AI/ML &amp; DevOps engineer. The name comes from how the work actually happens: every project triggers the next: a retrieval pipeline sparks a voice coach, a detection experiment sparks a surveillance tool, a game sparks a platform. A chain reaction.</p>
            <p>The work runs in two directions. <strong>Thretrix Solutions</strong> builds AI systems, products and platforms: RAG pipelines, computer vision, MLOps, and the web products around them. <strong>Thretrix Studios</strong> builds entertainment: multiplayer games, shared photo experiences, playable art.</p>
            <p>One principle holds across both: <strong>numbers are earned, not invented.</strong> A metric appears here only if it was actually measured. Projects that haven&apos;t been formally evaluated say so, plainly, and so does the AI assistant on every card.</p>
          </div>
          <div className="facts hud">
            <span className="c"></span>
            <div className="fact"><small>Base</small><b>UAE · working <em>worldwide</em></b></div>
            <div className="fact"><small>Divisions</small><b>Solutions <em>+</em> Studios</b></div>
            <div className="fact"><small>Focus</small><b>AI/ML · LLM systems · DevOps</b></div>
            <div className="fact"><small>Principle</small><b>Measured, or marked <em>not evaluated</em></b></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */
const CONTACTS = [
  { lab: "Studio", val: "thretrix@gmail.com", href: "mailto:thretrix@gmail.com", note: "Projects, services, general enquiries" },
  { lab: "Direct", val: "nikhilvijayapuri@gmail.com", href: "mailto:nikhilvijayapuri@gmail.com", note: "Nikhil, personally" },
  { lab: "Apps & games", val: "thretrix.official@gmail.com", href: "mailto:thretrix.official@gmail.com", note: "Game support, Google Play apps and privacy questions" },
  { lab: "GitHub", val: "NIKHIL-956653", href: "https://github.com/NIKHIL-956653", note: "Public code and portfolio repos", ext: true },
  { lab: "LinkedIn", val: "Nikhil Chandra", href: "https://www.linkedin.com/in/nikhil-chandra-133ncsr200233", note: "Background and experience", ext: true },
];

export function ContactView() {
  return (
    <section>
      <div className="wrap">
        <div className="sec-head"><span className="tag">05 // Contact</span><h2>Start the next <em>reaction</em></h2></div>
        <p className="lede">For anything Thretrix: a project, a collaboration, a question about the work. Individual products also have their own inboxes, listed on their cards.</p>
        <div className="contact-grid">
          {CONTACTS.map((c) => (
            <a key={c.lab} className="ccard" href={c.href} {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <small>{c.lab}</small><span>{c.val}</span><p>{c.note}</p><i></i>
            </a>
          ))}
        </div>
        <p className="contact-note">Base: UAE · working worldwide. If you asked the on-site assistant something it couldn&apos;t verify, this is where the real answer comes from.</p>
      </div>
    </section>
  );
}
