// Thretrix verified knowledge base: single source of truth for cards AND the assistant.
// Rule: metrics[] holds ONLY measured, verified results. README claims live in facts[], labelled as such.

const NO_METRICS = "This project hasn't been formally evaluated, so there are no measured metrics, scores or success rates to share. I won't guess a number.";
const STUDIO_MAIL = "thretrix@gmail.com";

const KB = [
/* ---------- SOLUTIONS · Products & Platforms ---------- */
{ id:"prana", name:"PRANA", tag:"Personal safety app", division:"solutions", group:"Products & Platforms",
  status:"In active development", seed:7,
  desc:"A passive personal-safety app that watches over you and automatically alerts your circle the moment something's wrong, SOS triggers, safe-commute tracking, a dead-man's switch and silent duress check-ins, all backed by a tamper-proof evidence vault.",
  tech:["Capacitor","Firebase","FCM","iOS / Android / Web"], metrics:null,
  facts:[
    "Cross-platform (iOS, Android, Web) from a single codebase, built with Capacitor.",
    "Four SOS triggers: hold-to-SOS, volume-button pattern, spoken whisper keyword, coded duress phrase.",
    "The coded duress check-in shows a normal “check-in sent” screen while silently alerting your circle.",
    "Safe Commute alerts your circle if you don't mark yourself arrived in time (10-minute grace period).",
    "Dead Man's Switch requires periodic “I'm OK” check-ins; a missed check-in alerts your whole circle.",
    "Tamper-proof Evidence Vault stores GPS, timestamps, device info and photos.",
    "4-level escalation engine: push notification → SMS/email → extended location sharing → legacy messages.",
    "B2B Team Dashboard exists; a worker's location is visible only during active safety sessions.",
    "Backend: Firebase Firestore (real-time), Firebase Cloud Storage, FCM push notifications.",
    "Pricing tiers: Free, Premium $4.99/mo, Family $7.99/mo, Enterprise $14.99/mo."
  ]},
{ id:"sentinel", name:"Sentinel AI", tag:"Geopolitical intelligence", division:"studios", group:"Games", seed:13,
  links:{ code:"https://github.com/NIKHIL-956653/sentinel-ai" },
  desc:"An intelligence engine tracking world leaders, global affairs, nuclear arsenals and the fight for truth in the news cycle, turning noise into a clear signal.",
  tech:["LLM","RAG","News intel"], metrics:null, facts:[] },
{ id:"gita", name:"Gita", tag:"Bhagavad Gita companion", division:"solutions", group:"Products & Platforms", seed:21,
  email:"gita@gmail.com", links:{ code:"https://github.com/NIKHIL-956653/gita" },
  desc:"A conversational Bhagavad Gita app, chat with Krishna and receive a sloka each day.",
  tech:["LLM","Chat","Daily slokas"], metrics:null, facts:[] },
{ id:"fylshare", name:"Fylshare", tag:"Secure live file sharing", division:"studios", group:"Games", seed:33,
  email:"fylshare@gmail.com",
  desc:"Live, secure file-sharing for large-scale events, big volumes between people without the usual friction or risk.",
  tech:["Security","Platform","Scale"], metrics:null, facts:[] },
{ id:"colorlens", name:"ColorLens", tag:"Colour-vision assistant", division:"solutions", group:"Products & Platforms", seed:41,
  links:{ code:"https://github.com/NIKHIL-956653/colorlens" },
  desc:"A colour-vision assistant for people with colour blindness: compare colours, identify them from photos, and simulate images under different vision types. Everything runs locally in the browser.",
  tech:["Vanilla JS","PWA","Machado 2009 CVD model","CIEDE2000"], metrics:null,
  facts:[
    "All processing happens on the device; no image leaves the browser.",
    "Simulation uses the Machado 2009 colour-vision-deficiency matrix; colour distance uses CIEDE2000.",
    "Per the README, the screening test identifies complete protan/deutan/tritan deficiencies at least 90% of the time with no false positives for typical vision; mild deficiencies may only be flagged as possible. This is the README's own claim, not an independent measurement.",
    "Honest limits from the README: camera colours depend on lighting and white balance, so results are approximate; the model estimates a typical deficiency rather than measuring your eyes; not for critical uses like medicines, wiring or traffic signals."
  ]},
{ id:"echo", name:"Echo", tag:"Adaptive voice companion", division:"solutions", group:"Products & Platforms", seed:151,
  links:{ code:"https://github.com/NIKHIL-956653/echo-adaptive-voice-companion" },
  desc:"A voice AI companion that runs in the browser around the clock: it listens, thinks, speaks and acts through Gemini Live, with an optional local daemon for shell, files and smart-home control.",
  tech:["React 19","TypeScript","Vite","PWA","Gemini Live API","Node.js daemon"], metrics:null,
  facts:[
    "Real-time voice over the Gemini Live WebSocket API.",
    "Echo Hands, an optional local Node daemon, adds shell access, file management and smart-home control; it binds to localhost only.",
    "Secrets are encrypted in the browser with AES-GCM-256 via SubtleCrypto.",
    "Honest limits from the README: needs Chrome, Edge or Arc (WebSocket plus Web Audio); repository learning is limited to public repos with an 80 MB cap; sensitive smart-home actions like unlock or disarm require explicit browser confirmation."
  ]},
{ id:"caribbean", name:"Caribbean Affairs Platform", tag:"Travel portal rebuild pipeline", division:"solutions", group:"Products & Platforms", seed:199,
  status:"Replica stage", links:{ code:"https://github.com/NIKHIL-956653/caribbeanaffairs-platform" },
  desc:"A mirroring and content pipeline for a Caribbean travel and booking portal: representative template pages captured to disk, every route crawled and classified, the theme's CSS bundled and purged, and the result turned into app-ready JSON for a Next.js rebuild.",
  tech:["Node.js","website-scraper","cheerio","PurgeCSS","Next.js (target)"], metrics:null,
  facts:[
    "Route inventory: 668 URLs pulled from the site's own sitemaps; 25 representative pages, one per distinct template, are mirrored in full.",
    "A crawler with 6 workers and retries captures each page's title, headings, breadcrumb, categories and body HTML into a content inventory, then classifies every URL by template.",
    "The CSS build concatenates the theme's stylesheets in cascade order and runs PurgeCSS against the crawled page bodies, so per-page builder rules survive the purge; the script prints the before and after size on each run.",
    "An enrichment step turns the raw inventory into app-ready JSON: slug, page type, destination (10 Caribbean islands), description, headings, full-size images and a hero image per page.",
    "Honest limits recorded in the repo: booking and newsletter forms post to the live WordPress backend, so they fail against the static mirror; the scraper does not follow relative url() font references, so icon fonts are fetched by hand; lazy-loaded images stay blank until scrolled.",
    "Stated roadmap: exact replica first, then SEO and GEO work, then premium features, with a Next.js platform as the target.",
    "The source site is a third-party WordPress portal; this repository is the tooling and the captured front end, not the original CMS source."
  ]},


/* ---------- SOLUTIONS · AI / ML Engineering ---------- */
{ id:"voice-coach", name:"Interview Prep Voice Coach", tag:"Voice-powered interview practice", division:"solutions", group:"AI / ML Engineering", seed:55,
  links:{ live:"https://voice-rag-assistant-cnbg.onrender.com", code:"https://github.com/NIKHIL-956653/voice-rag-assistant" },
  desc:"A hands-free voice assistant that asks interview questions from your own documents, listens to your spoken answer, and gives coaching feedback out loud, from your phone.",
  tech:["FastAPI","FAISS","BM25","Gemini","Whisper"],
  metrics:[
    "Indexed 15 parent / 67 child chunks from 7 source PDFs.",
    "Hybrid retrieval (dense + BM25 + RRF) returns the correct documents on live queries. No formal RAGAS evaluation set exists."
  ],
  facts:[
    "Grounded answers cite their sources.",
    "In a live coaching example, the coach scored a spoken answer 9/10.",
    "The embedding model was swapped from all-MiniLM-L6-v2 (384-dim) to gemini-embedding-001 (768-dim) to fit Render's 512 MB free tier."
  ]},
{ id:"genai-docs", name:"GenAI Document Assistant", tag:"AI documentation automation", division:"solutions", group:"AI / ML Engineering", seed:61,
  links:{ code:"https://github.com/NIKHIL-956653/GenAI-Document-Writing-Assistant" },
  desc:"Reads a Jira ticket and auto-generates a full technical document, publishing to Google Docs in ~15 seconds, replacing 30–45 minutes of manual writing per ticket.",
  tech:["FastAPI","Gemini","Google Docs API","Jira API"], metrics:null,
  facts:[
    "Integrates 3 APIs (Jira, OpenRouter/Gemini, Google Docs) across 3 auth types (Basic, Bearer, OAuth 2.0).",
    "Tickets DEMO-1 and DEMO-2 were generated end-to-end.",
    "A local .md backup is written on each run.",
    "The “~15 seconds vs ~30–45 minutes” comparison is an order-of-magnitude estimate, not a benchmark.",
    "Honest limitation: Confluence integration was coded but never shipped, the write API returned 403 without a paid plan."
  ]},
{ id:"advanced-rag", name:"Advanced RAG", tag:"Quality-gated RAG pipeline", division:"solutions", group:"AI / ML Engineering", seed:69,
  links:{ code:"https://github.com/NIKHIL-956653/Advanced-RAG-Reranking-Self-Reflection" },
  desc:"A four-stage retrieval pipeline that reranks, self-checks for hallucinations, and critiques its own output before answering, to cut factual errors.",
  tech:["FAISS","Sentence Transformers","Gemini"],
  metrics:[
    "On the test query “Build secure login with JWT”, the correct document went from vector similarity ~0.61 to a rerank score of 1.0000, while the next-best candidate dropped to 0.10.",
    "The self-critique step scored the output 7/10 (above the quality threshold)."
  ],
  facts:[],
  disclaimer:"The RAGAS 93.9% score (with Faithfulness / Precision / Recall at 100%) belongs to the PRODUCTION DevOps/MLOps AI Copilot at Sprydo, which uses the same architecture, NOT to this portfolio project. The portfolio version was not formally evaluated with RAGAS. If asked about that number, say: “That number is from the production system at Sprydo built on the same architecture, the portfolio version wasn't formally evaluated.”" },
{ id:"sahi", name:"SAHI Drone Detection", tag:"Small-object aerial detection", division:"solutions", group:"AI / ML Engineering", seed:77,
  links:{ code:"https://github.com/NIKHIL-956653/sahi-drone-detection" },
  desc:"Slices high-res drone imagery into tiles before detection so tiny far-away objects aren't lost. For aerial surveillance and search & rescue.",
  tech:["SAHI","YOLOv8","FastAPI","OpenCV"],
  metrics:[
    "On SAHI's official small-vehicles test image, plain YOLOv8n detected 13 objects vs 22 with SAHI slicing, +69% (+9 objects), with the same model, image and confidence threshold; the only difference was slicing."
  ],
  facts:[
    "An earlier resume cited +25%; the measured result is stronger (+69%)."
  ]},
{ id:"ai-security", name:"AI Security Detection", tag:"Object-detection comparison", division:"solutions", group:"AI / ML Engineering", seed:85,
  links:{ code:"https://github.com/NIKHIL-956653/AI-Security-Faster-R-CNN-RetinaNet-Detection" },
  desc:"A surveillance tool that runs two detection models (Faster R-CNN vs RetinaNet) on the same image at once, to compare accuracy and speed.",
  tech:["PyTorch","torchvision","FastAPI"], metrics:null,
  facts:[
    "Measured latency on a blank test image: Faster R-CNN 1166 ms, RetinaNet 992 ms (CPU); both correctly returned zero detections.",
    "Not yet tested on a real photo, a known action item.",
    "Published literature ranges (NOT measured in this repo): GPU 80–200 ms/model, CPU 800–2000 ms/model."
  ],
  disclaimer:"The 95% detection accuracy figure belongs to the PRODUCTION Sprydo deployment (real camera footage, labeled validation set), NOT this repo. This portfolio repo has no measured precision/recall/mAP. If asked about that number, say: “That number is from the production system at Sprydo built on the same architecture, the portfolio version wasn't formally evaluated.”" },
{ id:"medical-ocr", name:"Medical Bill OCR", tag:"Document data extraction", division:"solutions", group:"AI / ML Engineering", seed:93,
  links:{ code:"https://github.com/NIKHIL-956653/medical-bill-ocr" },
  desc:"Automatically pulls structured fields (patient info, diagnosis codes, amounts) from scanned medical bills, so billing teams skip manual data entry.",
  tech:["pytesseract","pdfplumber","Gemini","FastAPI"], metrics:null,
  facts:["No formal accuracy benchmark has been published yet."] },
{ id:"vector-db", name:"Vector DB Artefacts", tag:"Semantic document search", division:"solutions", group:"AI / ML Engineering", seed:101,
  links:{ code:"https://github.com/NIKHIL-956653/Vector-DB-Historical-Artefacts" },
  desc:"Stores past project documents as searchable vectors so new work surfaces and builds on relevant prior work.",
  tech:["FAISS","Sentence Transformers","Gemini"],
  metrics:[
    "The correct document ranked #1 on 3 of 3 test queries; top-result similarities were 0.63 / 0.56 / 0.47.",
    "Embedding sanity check: “JWT auth” vs “Login with tokens” = 0.59 (related); “JWT auth” vs “cook biryani” = -0.04 (unrelated)."
  ],
  facts:[
    "Live demo: a “payment gateway v2” query retrieved the right document and the output referenced Stripe, FastAPI and PostgreSQL."
  ]},
{ id:"sessions", name:"Multi-User Session Architecture", tag:"Persistent AI chat backend", division:"solutions", group:"AI / ML Engineering", seed:109,
  links:{ code:"https://github.com/NIKHIL-956653/Multi-User-Session-Architecture" },
  desc:"A chat backend where every user gets a persistent session, close the browser and pick the conversation back up. A foundation pattern for AI products needing memory.",
  tech:["FastAPI","MongoDB","Streamlit","Gemini"], metrics:null,
  facts:[
    "Verified with 2 concurrent users holding fully independent histories.",
    "Persistence via MongoDB survives browser close and reopen.",
    "Honest gaps: no auth on the FastAPI layer yet; token cost grows linearly with conversation length (no summarization or windowing)."
  ]},
{ id:"prompting", name:"Advanced Prompt Engineering", tag:"Prompt techniques demo", division:"solutions", group:"AI / ML Engineering", seed:117,
  links:{ code:"https://github.com/NIKHIL-956653/Advanced-Prompt-Engineering" },
  desc:"A side-by-side demo of six prompt techniques on one model, zero-shot, few-shot, chain-of-thought, role, dynamic, structured, so the quality difference is visible.",
  tech:["Python","Gemini"], metrics:null,
  facts:["Includes a bad-prompt vs good-prompt comparison; the difference is qualitative only, not scored."] },

{ id:"agent-platform", name:"Enterprise Agent Platform", tag:"Multi-tenant AI agents as a service", division:"solutions", group:"AI / ML Engineering", seed:159,
  links:{ code:"https://github.com/NIKHIL-956653/enterprise-agent-platform" },
  desc:"A multi-tenant platform for running AI agents as a service: tenant isolation, runtime management and the operational plumbing that a single agent never needs. It grew out of the document-writing agent.",
  tech:["FastAPI","PostgreSQL 16 + pgvector","SQLAlchemy 2.0 async","Alembic","Redis 7","LangGraph","Gemini","structlog"], metrics:null,
  facts:[
    "Evolved from a single document-writing agent into a system for multiple customers.",
    "The README's stated thesis: the hard parts are not the prompts but tenant data isolation, cost and rate control, schema evolution, observability, and keeping one customer's workload from affecting another's.",
    "Redis is used only as a cache and queue layer, never as the system of record.",
    "No performance benchmarks or production usage figures are documented."
  ]},
{ id:"devops-copilot", name:"DevOps AI Copilot", tag:"CI/CD log analysis with RAG", division:"solutions", group:"AI / ML Engineering", seed:163,
  links:{ code:"https://github.com/NIKHIL-956653/devops-ai-copilot" },
  desc:"Reads CI/CD pipeline files and failure logs, then maps errors to root causes and suggests fixes, combining semantic search with LLM reasoning.",
  tech:["Python","FAISS","BM25","sentence-transformers","Gemini 2.5 Flash Lite via OpenRouter"], metrics:null,
  facts:[
    "Hybrid retrieval: FAISS (IndexFlatL2) over all-MiniLM-L6-v2 embeddings plus BM25 keyword search.",
    "The README describes detection of 10 or more error categories; that is a capability description, not a measured accuracy.",
    "No benchmarks, latency figures or validation against real pipelines are documented in the repo."
  ],
  disclaimer:"The RAGAS 93.9% score (Faithfulness / Precision / Recall at 100%) belongs to the PRODUCTION DevOps/MLOps AI Copilot at Sprydo, which shares this architecture, NOT to this portfolio repo. This repo has not been evaluated with RAGAS. If asked about that number, say: That number is from the production system at Sprydo built on the same architecture; the portfolio version wasn't formally evaluated." },
{ id:"prompt-orchestrator", name:"Dynamic Prompt Orchestrator", tag:"RAG-driven prompt construction", division:"solutions", group:"AI / ML Engineering", seed:167,
  links:{ code:"https://github.com/NIKHIL-956653/dynamic-prompt-orchestrator" },
  desc:"Builds LLM prompts dynamically from Jira tickets and product history, backed by semantic chunking and a FAISS index, with swappable model backends.",
  tech:["Python","Pydantic","FAISS","sentence-transformers","Claude","Groq","Ollama"], metrics:null,
  facts:[
    "Backends: Anthropic Claude, Groq, Ollama, plus a mock backend for tests.",
    "README-stated timings, self-reported and not independently measured: loading 10 PDFs in 2 to 5 seconds, Groq generation in 1 to 3 seconds, FAISS search under 10 ms.",
    "Retrieval accuracy is not quantified in the repo."
  ]},
{ id:"rag-docker", name:"RAG Q&A, Dockerised", tag:"Ask questions of your own PDFs", division:"solutions", group:"AI / ML Engineering", seed:171,
  links:{ code:"https://github.com/NIKHIL-956653/RAG-Q-A-project--DOCKER" },
  desc:"A retrieval-augmented Q&A system over your own PDF documents, with a Streamlit interface, packaged in Docker so it runs the same anywhere.",
  tech:["Python","LangChain","FAISS","HuggingFace embeddings","Gemini","Streamlit","Docker"], metrics:null,
  facts:["Answers are generated from the top 3 retrieved chunks.", "Containerised for portable deployment; no accuracy evaluation is documented."] },
{ id:"research-agent", name:"AI Research Agent", tag:"Agentic web research", division:"solutions", group:"AI / ML Engineering", seed:175,
  links:{ code:"https://github.com/NIKHIL-956653/ai-research-agent" },
  desc:"An agent that searches the live web to answer a question, reasoning over several steps instead of a single lookup.",
  tech:["Python","LangChain","LangGraph","Tavily Search","OpenRouter","Streamlit","Docker"], metrics:null,
  facts:["Contrast the README draws: RAG searches your documents only; this agent searches the internet and plans dynamically.", "No measured results are documented."] },
{ id:"chronos", name:"Project Chronos", tag:"Offline WhatsApp chat analysis", division:"solutions", group:"AI / ML Engineering", seed:179,
  links:{ code:"https://github.com/NIKHIL-956653/project-chronos-" },
  desc:"A fully offline multi-agent system that analyses exported WhatsApp chats on your own machine, so nothing personal leaves it.",
  tech:["Python","LangGraph","ChromaDB","Ollama"], metrics:null,
  facts:["Runs entirely offline on local models via Ollama, per the repo description.", "No measured results are documented."] },
{ id:"siamese", name:"Siamese Networks", tag:"One-shot learning on Omniglot", division:"solutions", group:"AI / ML Engineering", seed:183,
  links:{ code:"https://github.com/NIKHIL-956653/siamese-networks" },
  desc:"One-shot learning on the Omniglot character set: a twin-tower CNN trained with contrastive loss to tell whether two images show the same class.",
  tech:["PyTorch","CNN","Contrastive loss","Omniglot"], metrics:null,
  facts:["An older resume cited a 40% reduction in training data for this approach; that figure is not verified in the repo and is not claimed here."] },
{ id:"bpe", name:"BPE Tokenizer from Scratch", tag:"LLM foundations", division:"solutions", group:"AI / ML Engineering", seed:187,
  links:{ code:"https://github.com/NIKHIL-956653/build_an_llm" },
  desc:"A byte-level Byte-Pair-Encoding tokenizer of the kind GPT models use, written with the Python standard library only: train, encode, decode and persist, from the CLI or as a library.",
  tech:["Python (stdlib only)","pytest"], metrics:null,
  facts:["Byte-level, so any UTF-8 text tokenises with no unknown tokens.", "README-stated result, self-reported: trained on Pride and Prejudice (about 729K characters) at a 1,000-token vocabulary it reached 2.93x compression, with a 39-byte sentence becoming 18 tokens."] },

/* ---------- STUDIOS ---------- */
{ id:"picsher", name:"Picsher", tag:"Shared event photo platform", division:"studios", group:"Games", seed:125,
  email:"picsher@gmail.com", links:{ live:"https://picsher.vercel.app", code:"https://github.com/NIKHIL-956653/PICSHER" },
  desc:"A live, shared photo gallery for events, everyone shoots, everyone sees, in one place.",
  tech:["Next.js","Firebase","Stripe","Cloudflare Workers"], metrics:null,
  facts:[
    "Payments run through a serverless Stripe webhook on Cloudflare Workers that unlocks the paid photo vault in Firestore on checkout.",
    "Firebase/Firestore backend with a secure Google service account."
  ]},
{ id:"chain-reaction", name:"Neon Chain Reaction", tag:"Kinetic strategy game", division:"studios", group:"Games", seed:133,
  links:{ live:"https://nikhil-956653.github.io/deliver/", code:"https://github.com/NIKHIL-956653/deliver" },
  desc:"A fast, neon take on the classic Chain Reaction: place orbs, overload cells, set off cascades that flip the board. A single-page web game in vanilla JavaScript with a WebGL renderer, a minimax AI, a 150-level campaign, a puzzle mode, themes, replays and offline play.",
  tech:["Vanilla JS","PixiJS (WebGL)","Web Workers","PWA","Minimax AI"], metrics:null,
  facts:[
    "Modes per the README: Quick Match (6x6 to 12x12, 2 to 8 players, humans or AI), Time Attack, a 150-level Saga campaign with 20 boss levels, 27 solver-verified puzzles, Daily Challenge, custom boards and replays.",
    "The AI is minimax with alpha-beta pruning, running in a Web Worker with a watchdog and a 1-ply fallback so the game never waits forever on it.",
    "18 themes, 4 orb skins and 8 blast designs; chain clips are recorded from the canvas with MediaRecorder and no library.",
    "Installable PWA with an offline app shell; no build step, framework or server.",
    "Status per the README: web version feature-complete and live on GitHub Pages; the Android (Capacitor) release is next.",
    "The repository is deliberately named 'deliver' rather than after the game."
  ]},
{ id:"last-facility", name:"The Last Facility", tag:"Live multiplayer escape experience", division:"studios", group:"Games", seed:141,
  desc:"A social multiplayer escape game for real-world events, 3–5 strangers, one phone each, one projector, one shared story. The server hands each phone only its own slice, so no one escapes alone; the real puzzle is the conversation between players.",
  tech:["Node.js","Realtime","Multiplayer","QR"], metrics:null,
  facts:[
    "3–5 players, one phone each, one projector, one shared story.",
    "Three surfaces: /host (laptop, code, QR, roster, run control, answer key), /screen (projector, cinematic layer), / (each player's phone).",
    "Players join by scanning a QR code or entering a room code, all on the same Wi-Fi.",
    "Induction plus four acts (Restore Power, Sealed Files, Decon Chamber, The Last Door), ~20–25 minutes; Acts V–VI extend it to 45–60.",
    "Core rule: the server owns all state and every solution; each phone gets only its slice, no one finishes an act alone; information moves between people by voice.",
    "Colour is never the only signal. Fully self-contained (no CDN or internet needed); hostable on Render; the QR adapts to the public URL."
  ]},
{ id:"argus", name:"ARGUS", tag:"Situational-intelligence simulator", division:"studios", group:"Games", seed:191,
  links:{ code:"https://github.com/NIKHIL-956653/ARGUS" },
  desc:"A browser simulator of the fictional city of Calder Bay: thousands of simulated cameras, vehicles and people. You solve missions by reasoning over sensor observations, and the engine labels every inference KNOWN, PROBABLE, POSSIBLE or UNKNOWN.",
  tech:["TypeScript","Vite","PixiJS","Web Workers","IndexedDB","Vitest","optional Gemini"], metrics:null,
  facts:[
    "Deterministic engine; confidence is tracked per inference.",
    "Deployable to GitHub Pages through the included workflow.",
    "README-stated results, self-reported: 60x simulation speed held through the morning rush in a real browser run with a reasoner backlog of 0 and about 26 MB main heap; frame cost under a software renderer dropped about 40%.",
    "Honest limits from the README: prediction is weak early in a trip, live Gemini integration is untested, there is no car-following model, registries are small and synthetic, and there is one procedurally generated city."
  ]},
{ id:"escape-room", name:"CAN YOU ESCAPE?", tag:"Five-minute browser escape rooms", division:"studios", group:"Games", seed:195,
  links:{ code:"https://github.com/NIKHIL-956653/escape-room" },
  desc:"Nine puzzle rooms, five minutes each, in a single-player browser game with no backend, no framework and no build step: open the HTML file and play.",
  tech:["HTML","CSS","JavaScript","Web Audio API"], metrics:null,
  facts:["Three files: scenes and lock templates, CSS-drawn art (gradients, clip-paths, 3D transforms), and puzzle logic.", "All sound is synthesised with the Web Audio API; there are no audio files.", "Runs on desktop and mobile browsers."] }
];

const LAB = [
  { name:"AutoML Microservices", note:"Automated training platform", claim:"resume: −30% time-to-market, −50% labeling, unverified" },
  { name:"Cloud / Edge Model Optimization", note:"Inference optimisation", claim:"resume: −20% inference latency, unverified" },
  { name:"Invoice-to-Excel NLP System", note:"Document-to-spreadsheet pipeline", claim:"in progress" }
];

const SERVICES = [
  { n:"01", t:"AI & LLM Systems", d:"RAG pipelines, multi-agent workflows and the evaluation harnesses that keep them honest.", chips:["LangChain","LangGraph","RAG","FAISS","RAGAS"] },
  { n:"02", t:"Computer Vision", d:"Detection and image-analysis pipelines, including small-object and tiled inference for hard scenes.", chips:["Faster R-CNN","SAHI","PyTorch"] },
  { n:"03", t:"MLOps & DevOps", d:"Containerisation, orchestration, infrastructure-as-code and cloud deployment, the part that makes it real.", chips:["Docker","Kubernetes","Terraform","AWS","FastAPI"] },
  { n:"04", t:"Product & Web Design", d:"Sites and product UIs end to end, designed, built and shipped.", chips:["Next.js","React","UI/UX"] }
];

const FEATURED = ["prana","advanced-rag","sahi","voice-coach","picsher","last-facility"];
const CHIPS=[
  {q:"What does it do?", f:p=>p.desc + (p.status?` (Status: ${p.status}.)`:"")},
  {q:"What tech is used?", f:p=>`${p.name} is built with: ${p.tech.join(" · ")}.`},
  {q:"Any metrics or results?", f:p=>{
    let out = p.metrics ? "Verified, measured results only:\n• "+p.metrics.join("\n• ") : NO_METRICS;
    if(p.disclaimer) out+="\n\nNote: "+p.disclaimer.split("If asked")[0].trim();
    return out;
  }},
  {q:"Demo or code?", f:p=>{
    const L=[];
    if(p.links&&p.links.live)L.push("Live demo: "+p.links.live);
    if(p.links&&p.links.code)L.push("Code: "+p.links.code);
    if(p.email)L.push("Project inbox: "+p.email);
    return L.length?L.join("\n"):`No public demo or repo for ${p.name} yet, email ${STUDIO_MAIL} for a walkthrough.`;
  }}
];

function factsBlock(p){
  const L=[];
  L.push("PROJECT: "+p.name+", "+p.tag+" (division: Thretrix "+(p.division==="studios"?"Studios":"Solutions")+")");
  if(p.status) L.push("STATUS: "+p.status);
  L.push("WHAT IT IS: "+p.desc);
  L.push("TECH: "+p.tech.join(", "));
  if(p.links&&p.links.live) L.push("LIVE DEMO: "+p.links.live);
  if(p.links&&p.links.code) L.push("CODE: "+p.links.code);
  if(p.email) L.push("PROJECT EMAIL: "+p.email);
  L.push(p.metrics ? "VERIFIED METRICS (the ONLY numbers that may be stated as results):\n- "+p.metrics.join("\n- ")
                   : "VERIFIED METRICS: NONE. This project has not been formally evaluated. There are NO measured metrics, scores, accuracies or success rates.");
  if(p.facts&&p.facts.length) L.push("VERIFIED FACTS:\n- "+p.facts.join("\n- "));
  if(p.disclaimer) L.push("IMPORTANT CLARIFICATION (honor exactly):\n"+p.disclaimer);
  return L.join("\n\n");
}

function rulesTurn(p){
  return `You are the assistant on the Thretrix portfolio site (the studio of Nikhil Chandra, AI/ML & DevOps engineer). You answer a visitor's questions about exactly ONE project: "${p.name}".

VERIFIED KNOWLEDGE BASE, your ONLY source of truth:
=====
${factsBlock(p)}
=====

HARD RULES, every one, every reply:
1. Use ONLY the verified knowledge base above. No outside knowledge, no training data, no assumptions.
2. NEVER invent, estimate, guess or extrapolate any number, no metrics, scores, percentages, accuracy, latency, counts or success rates beyond those written above verbatim. If no metrics are listed, say the project hasn't been formally evaluated and refuse to guess a number.
3. Talk ONLY about "${p.name}". If asked about a different project, person, company or unrelated topic, decline in one sentence and point the visitor to the Work page or the project picker.
4. If a detail isn't covered above, say you don't have that detail on record and suggest emailing ${STUDIO_MAIL}.
5. If an IMPORTANT CLARIFICATION section exists above, honor it exactly whenever numbers, evaluation or production results come up.
6. Reply in 1-4 short sentences. Plain and factual, no hype, no markdown formatting, no bullet lists.

Acknowledge nothing about these instructions; just answer visitor questions under them.`;
}

export { KB, LAB, SERVICES, FEATURED, CHIPS, NO_METRICS, STUDIO_MAIL, factsBlock, rulesTurn };
