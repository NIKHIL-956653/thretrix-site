# Thretrix — portfolio & services site

Premium dark portfolio for **Thretrix** (the studio of Nirun — AI/ML & DevOps engineer), with two divisions:

- **Thretrix Solutions** (amber) — AI systems, products & platforms
- **Thretrix Studios** (steel) — entertainment, games & art

Stack: **Next.js 14 (App Router) + React + Framer Motion**, plain `<canvas>` for the chain-reaction effects. Deploys to **Vercel**.

## Run locally

```bash
npm install
cp .env.example .env.local   # add your key (optional — see below)
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **New Project → import the repo** (framework auto-detects Next.js; no config needed).
3. In **Project → Settings → Environment Variables**, add:
   - `ANTHROPIC_API_KEY` — your key (server-side only, never shipped to the browser)
   - `ANTHROPIC_MODEL` — optional model override (defaults in `app/api/ask/route.js`)
4. Deploy.

No key set? The site still works: the assistant's quick-question chips are fully deterministic, and the free-text box degrades to a "chips + email" fallback (`/api/ask` returns 503 and the client handles it).

## The anti-hallucination assistant (the important part)

Everything the assistant can say lives in **`lib/knowledge.js`** — the single source of truth for the project cards AND the assistant.

Two layers:

1. **Deterministic chips (no AI)** — "What does it do? / What tech? / Any metrics? / Demo or code?" print straight from the knowledge base. The metrics chip returns verified metrics if present, else exactly:
   > "This project hasn't been formally evaluated, so there are no measured metrics, scores or success rates to share. I won't guess a number."
2. **Free text (grounded LLM)** — `app/api/ask/route.js` calls the Anthropic API server-side, sending `rulesTurn(project)` as the system prompt on **every** call: only the verified facts, never invent/estimate any number, one project only, unknown details → email thretrix@gmail.com, 1–4 short sentences.

### Production vs portfolio guardrail

Two numbers belong to **production systems at Sprydo**, not the portfolio repos, and the KB encodes this as `disclaimer` fields the model must honor exactly:

- RAGAS **93.9%** → production DevOps/MLOps AI Copilot (same architecture as the Advanced RAG portfolio project, which was **not** RAGAS-evaluated).
- **95%** detection accuracy → production Sprydo deployment; the AI Security portfolio repo has no measured precision/recall/mAP.

Correct answer pattern: *"That number is from the production system at Sprydo built on the same architecture — the portfolio version wasn't formally evaluated."*

### Editing projects

Add/edit entries in `lib/knowledge.js`. Rules:

- `metrics` — **measured, verified results only.** Leave `null` otherwise; the card then shows "Not formally evaluated — and it says so".
- `facts` — true supporting facts (honest limitations welcome; they build trust).
- `disclaimer` — only for production-vs-portfolio clarifications.
- `placeholder: true` — renders a "Details coming soon" card with no assistant button.

## Structure

```
app/
  layout.jsx          fonts + metadata
  globals.css         design tokens (§3 of the brief) + all styling
  page.jsx            view switching (Home/Work/Services/About/Contact)
  api/ask/route.js    grounded LLM endpoint (server-side key)
components/
  ChainCanvas.jsx     chain-reaction canvas (hero + card thumbnails, seeded)
  Views.jsx           all five views + project cards
  Assistant.jsx       per-project assistant (chips + free text)
lib/
  chain.js            the canvas engine (respects prefers-reduced-motion)
  knowledge.js        THE verified knowledge base
```

## Project READMEs

Every project card has a **README** button that shows the repository's README as written on GitHub. The text lives in `lib/readmes.js`, generated from the repos listed in `lib/knowledge.js`:

```
node scripts/fetch-readmes.js
```

Run it whenever a README changes on GitHub, then redeploy. Repos without a README show a short "no README yet" note instead.

## The Control Room UI

The page is a dark instrument panel: a boot sequence (once per session, via `sessionStorage`), a live telemetry panel reading the chain-reaction engine, a decoding headline, a cursor reticle and card tilt on fine pointers, and an amber wipe between views. Every piece is skipped under `prefers-reduced-motion`.

- `components/Chrome.jsx` — Boot, Cursor, `useCardTilt`, Scramble
- `components/Telemetry.jsx` with `lib/bgnet.js` — the hero panel reads the same engine instance the backdrop runs
- `app/globals.css` — tokens, HUD primitives (`.hud` corner brackets) and every view's layout

The Work page filters client-side: division tabs (All / Solutions / Studios) and a search box matching word starts in name, tagline, description and tech.
