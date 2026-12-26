// Every number and claim in this file is taken from the project's own repository
// (README, docs, committed results/logs) or from the resume. Nothing is estimated.

export type FlowNode = {
  label: string;
  note?: string;
  parts?: string[];
};

export type Decision = { title: string; body: string };

export type ResultTable = {
  caption: string;
  head: string[];
  rows: string[][];
  source?: string;
};

export type Project = {
  slug: string;
  color: string;
  tags: string[];
  name: string;
  tagline: string;
  domain: string;
  period?: string;
  context?: string;
  featured: boolean;
  stack: string[];
  github: string;
  live?: string;
  liveLabel?: string;
  metrics: { value: string; label: string }[];
  summary: string;
  problem: string;
  flowTitle: string;
  flow: FlowNode[];
  decisions: Decision[];
  tables?: ResultTable[];
  findings?: string[];
  limits?: string[];
};

const GH = "https://github.com/abhinavnagar29";

export const projects: Project[] = [
  {
    slug: "flexql",
    color: "#f59e0b",
    tags: ["systems", "databases", "cpp"],
    name: "FlexQL",
    tagline: "A SQL-like database engine in C++17, with its own wire protocol and write-ahead log.",
    domain: "Databases · Systems",
    period: "Feb – Mar 2026",
    context: "Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["C++17", "CMake", "POSIX sockets", "poll()", "WAL", "PGO / LTO"],
    github: `${GH}/FlexQL`,
    metrics: [
      { value: "1.85M", label: "rows/s insert throughput, 10M-row benchmark" },
      { value: "5.4 s", label: "to insert 10,000,000 rows" },
      { value: "22 / 22", label: "benchmark unit tests passing" },
    ],
    summary:
      "An embedded SQL engine that also runs as a server. It supports CREATE, INSERT, SELECT, WHERE and INNER JOIN, persists to disk through a write-ahead log with snapshot checkpoints, and serves multiple clients over Unix sockets or TCP.",
    problem:
      "The assignment fixed a client API and a benchmark harness, then left the engine open. I used it to learn where a database actually spends its time: how rows are laid out in memory, what a durable write costs, and how much of the latency is protocol rather than query.",
    flowTitle: "Request path, client to disk",
    flow: [
      { label: "Client API", note: "flexql_open / exec / close", parts: ["REPL client", "C/C++ programs"] },
      { label: "Transport", note: "auto-detected", parts: ["Unix domain socket", "TCP fallback", "in-process fallback"] },
      { label: "Server", note: "framed protocol", parts: ["poll() event loop", "serialized execution"] },
      { label: "Parser + executor", parts: ["CREATE · INSERT", "SELECT · WHERE", "INNER JOIN"] },
      { label: "Storage", parts: ["row blobs", "string pool", "primary-key hash index"] },
      { label: "Durability", parts: ["write-ahead log", "snapshot checkpoint"] },
    ],
    decisions: [
      {
        title: "Fixed-width rows and a string pool",
        body:
          "Each row is one contiguous blob of 8 bytes per column. Numbers are stored as doubles; strings are stored as an (offset, length) pair into an append-only pool per table. Inserts never allocate per row, which is most of why bulk insert is fast. The cost: INT and DECIMAL share one numeric representation, and the pool never compacts.",
      },
      {
        title: "One binary, three transports",
        body:
          "flexql_open() tries a Unix domain socket first, then TCP, then falls back to running the engine in-process. The same benchmark binary therefore runs against a local server, a remote one, or no server at all, without configuration.",
      },
      {
        title: "Concurrent connections, serialized execution",
        body:
          "The server multiplexes many clients with poll(), but executes queries one at a time against the shared engine. That keeps the engine deterministic and the shared state simple. The trade-off is no parallel query execution; for parallel throughput the API recommends one connection per thread.",
      },
      {
        title: "Durability as a dial",
        body:
          "Persistence is on by default: every write goes to the WAL, and snapshots bound how much log has to be replayed after a crash. fsync on every write is opt-in, because it is much slower, and the docs say so rather than hiding it.",
      },
      {
        title: "Making the hot path cheap",
        body:
          "Insert throughput came from batching, preallocation, building the index lazily, profile-guided optimisation with LTO, and caching SELECT responses on both client and server.",
      },
    ],
    findings: [
      "Inserted 10,000,000 rows in 5,411 ms through the official benchmark harness (1,848,087 rows/s).",
      "All 22 benchmark unit tests pass, including join validation, empty results and rejection of invalid SQL.",
      "State survives a restart: WAL replay plus snapshot recovery are covered by the persistence tests.",
    ],
    limits: [
      "WHERE accepts a single predicate; AND / OR are intentionally out of scope.",
      "Query execution is serialized, so throughput does not scale with cores on a single engine.",
    ],
  },
  {
    slug: "omnistream",
    color: "#8b5cf6",
    tags: ["backend", "ml", "databases"],
    name: "OmniStream",
    tagline: "A cross-domain recommender: two-stage retrieval and ranking on Postgres, pgvector and Redis.",
    domain: "Backend · Recommender systems",
    period: "Apr – May 2026",
    context: "Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["Node.js", "Express", "PostgreSQL 16", "pgvector", "Redis Streams", "React", "Python", "LightGBM", "NumPy"],
    github: `${GH}/OmniStream`,
    metrics: [
      { value: "17×", label: "faster p50 vector search with HNSW at 100K vectors" },
      { value: "11×", label: "more requests/s on recommendations with Redis caching" },
      { value: "10,823", label: "items across movies, talks, music and news" },
    ],
    summary:
      "Recommendations across five content domains. Candidates come from semantic search, collaborative filtering and a two-tower model; a learned ranker and an MMR diversity pass order them. It runs as a JWT-authenticated API with an event pipeline and scheduled retraining.",
    problem:
      "A movie and a TED talk share no interaction history, so the system has to connect them through content and behaviour together. I also wanted it to behave like a service rather than a notebook: models retrain on their own, and a bad model must not reach users.",
    flowTitle: "From request to ranked feed",
    flow: [
      { label: "React client", note: "REST + JWT" },
      { label: "Express API", parts: ["auth", "rate limiting", "OpenAPI docs"] },
      { label: "Candidate generation", parts: ["pgvector HNSW", "ALS collaborative filtering", "two-tower retriever", "trending · cold-start"] },
      { label: "Ranking", parts: ["LambdaMART teacher", "distilled linear student"] },
      { label: "MMR re-rank", note: "diversity on real embeddings" },
      { label: "Data + events", parts: ["Postgres + pgvector", "Redis cache", "Redis Streams worker"] },
    ],
    decisions: [
      {
        title: "A two-tower model written by hand",
        body:
          "The retriever is trained from scratch in NumPy with a manual forward and backward pass and an in-batch softmax (InfoNCE) loss. Writing the gradients myself was the point: it is the standard large-scale retrieval architecture and I wanted to know how it actually trains.",
      },
      {
        title: "Retraining with a promotion gate",
        body:
          "A scheduled job retrains collaborative filtering, the two-tower model and the ranker, then runs offline evaluation. The new model stays live only if nDCG@10 does not regress more than 3%; otherwise the previous artifacts are restored. I tested the rollback by forcing a regression and checking file checksums. Every decision is appended to an audit log.",
      },
      {
        title: "Serve a cheap model, train an expensive one",
        body:
          "The LightGBM LambdaMART ranker is the teacher. Production serves a linear student fitted to the teacher's scores (R² = 0.92), which runs in Node without a Python service in the request path.",
      },
      {
        title: "Events that survive a crashed worker",
        body:
          "Analytics events go through Redis Streams with consumer groups, retries and a dead-letter queue. XAUTOCLAIM reclaims messages from a consumer that died mid-processing, and there is a test for exactly that.",
      },
      {
        title: "Search that forgives typos",
        body:
          "Typeahead ranks by trigram similarity with a GIN pg_trgm index, about 8 ms per query at 10K+ items, so \"intersteller\" still finds Interstellar. Stale in-flight requests are cancelled on each keystroke.",
      },
    ],
    tables: [
      {
        caption: "Exact vs HNSW vector search, p50 latency",
        head: ["Vectors", "Brute force", "HNSW", "Speedup"],
        rows: [
          ["10,000", "7.46 ms", "1.53 ms", "4.9×"],
          ["50,000", "36.7 ms", "2.13 ms", "17.2×"],
          ["100,000", "69.37 ms", "4.08 ms", "17.0×"],
        ],
        source: "ml/ann_benchmark_results.json",
      },
      {
        caption: "GET /api/recommendations, Redis cache on vs off",
        head: ["", "Requests/s", "p50", "p95", "p99"],
        rows: [
          ["Redis on", "988", "12 ms", "40 ms", "55 ms"],
          ["Redis off", "88", "165 ms", "236 ms", "242 ms"],
        ],
        source: "load-tests/redis_on_vs_off_results.json",
      },
    ],
    findings: [
      "On full-catalog candidate recall, the two-tower model alone reaches 0.897 Recall@200, the best single retriever.",
      "Splitting a fixed candidate budget evenly across retrievers did worse than the two-tower model alone at every K. Fixed weights dilute a strong signal.",
      "Near-perfect precision on sampled negatives (1 positive vs 100 random items) mostly measures how easy random negatives are, so I report full-catalog recall alongside it.",
      "82 automated tests run against an isolated database, covering auth, rate limiting, worker crash recovery and malformed input.",
    ],
    limits: [
      "User interactions are simulated (300 users, about 33K events) because there is no real user base; the catalog itself is real data for four of the five domains.",
      "No end-to-end browser tests and no fairness analysis yet.",
    ],
  },
  {
    slug: "lazy-planner",
    color: "#10b981",
    tags: ["ai", "backend", "agents"],
    name: "Lazy Planner",
    tagline: "A scheduling agent that can touch your real calendar, and is built so it can't do so by accident.",
    domain: "Agentic AI · Backend",
    period: "Feb – Mar 2026",
    context: "Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["Python", "LangGraph", "Gemini", "FastAPI", "Google Calendar API", "SQLite", "React", "pytest", "GitHub Actions", "Docker"],
    github: `${GH}/LazyPlanner`,
    metrics: [
      { value: "80", label: "pytest tests with mocked LLM and Calendar API" },
      { value: "21", label: "agent evaluation scenarios run in CI" },
      { value: "1", label: "function in the codebase allowed to mutate a calendar" },
    ],
    summary:
      "You ask it in plain English, from Telegram or a web app, to create, move or cancel meetings. It checks your Google Calendar for conflicts, proposes a change and only acts after you confirm. Conversations pause and resume across requests.",
    problem:
      "A language model alone can't check a calendar, and shouldn't be trusted to write to one. The hard part was not calling the API. It was the engineering around it: validation, state that survives between messages, an explicit confirmation step, and failures that are recorded instead of lost.",
    flowTitle: "One turn through the agent graph",
    flow: [
      { label: "Interfaces", parts: ["Telegram webhook", "React web app"] },
      { label: "FastAPI", note: "one run_turn() for both" },
      { label: "agent ⇄ tools", note: "read tools loop, capped at 8", parts: ["Pydantic-validated args", "conflict checks"] },
      { label: "confirm", note: "interrupt(), checkpointed" },
      { label: "execute", note: "only after an explicit yes" },
      { label: "Persistence", parts: ["pending actions", "audit log", "LangGraph checkpointer"] },
    ],
    decisions: [
      {
        title: "The model proposes, code executes",
        body:
          "Tools such as propose_create_event only validate arguments, check conflicts and store a PendingAction. Exactly one function calls a mutating Calendar method, and it is reachable only after the graph's interrupt returns an explicit True.",
      },
      {
        title: "Yes means yes, by regex",
        body:
          "Whether a reply counts as confirmation is decided by deterministic parsing, not by asking the model. The one irreversible decision in the system does not depend on how a model reads \"yeah I guess so\". Ambiguous replies re-prompt and stay paused.",
      },
      {
        title: "A bug I found in my own migration",
        body:
          "LangGraph re-runs an interrupted node from the top on resume. My first graph created the pending action and paused in the same node, so an ambiguous reply created a duplicate. Splitting tools and confirmation into separate nodes fixed it, and a regression test pins it.",
      },
      {
        title: "Nothing is marked done before it's done",
        body:
          "Each action moves PENDING → EXECUTING → EXECUTED or FAILED (or REJECTED). It flips to EXECUTED only after the Calendar API returns; any exception is stored as FAILED with its reason and an audit-log row.",
      },
      {
        title: "OAuth handled like it matters",
        body:
          "OAuth state tokens are single-use and expire, which protects the callback against CSRF. Refresh tokens are stored per user and encrypted, and logs redact secrets. Timezone arithmetic is done in code, never by the model.",
      },
    ],
    findings: [
      "Third iteration of what started as a single-user CLI lab script. Moving from a hand-rolled state machine to LangGraph removed a duplicated source of conversation state.",
      "CI runs the backend tests, the evaluation harness and the frontend build on every push.",
    ],
  },
  {
    slug: "indiclens",
    color: "#f43f5e",
    tags: ["ml", "research", "llm"],
    name: "IndicLens",
    tagline: "My M.Tech thesis: testing whether language models understand India, not just its languages.",
    domain: "Research · LLM evaluation",
    period: "May 2026 – ongoing · thesis report Nov 2026",
    context: "M.Tech thesis, IIT Kharagpur · Advisor: Prof. Ritesh Sarkhel",
    featured: true,
    stack: ["Python", "vLLM", "Hugging Face Transformers", "SLURM", "statsmodels", "pytest"],
    github: `${GH}/IndicLens`,
    metrics: [
      { value: "4,869", label: "benchmark items from 31 source groups, in one 53-field schema" },
      { value: "4,280", label: "multiple-choice questions put to each of 3 models" },
      { value: "9", label: "dimensions of cultural alignment, in 4 pillars" },
    ],
    summary:
      "A benchmark and evaluation pipeline that asks how well language models handle Indian culture, regional variation, social norms and indirect meaning. I designed the framework, unified the data, built the inference and scoring pipeline, and ran the first three-model comparison.",
    problem:
      "Ask a model how to sell a house in Bengaluru and it may answer fluently about closing attorneys, when the real answer involves an Encumbrance Certificate and the Sub-Registrar. Fluency hides that kind of mistake. Existing datasets each test one piece of the problem, and pouring them all into a single score would mix culture with grammar, law and general knowledge.",
    flowTitle: "Pipeline, source data to scorecard",
    flow: [
      { label: "Sources", note: "31 groups", parts: ["published datasets", "266 items I wrote"] },
      { label: "Canonical schema", note: "53 fields", parts: ["source adapters", "structural checks"] },
      { label: "Four profiles", parts: ["core culture", "controls", "legal · medical", "bias"] },
      { label: "Inference", note: "answer key never in the prompt", parts: ["vLLM or HF", "SLURM, sharded"] },
      { label: "Shuffle and vote", note: "seeded option orders, mapped back" },
      { label: "Scorecards", parts: ["per dimension", "per source", "per language"] },
    ],
    decisions: [
      {
        title: "Don't let one number lie",
        body:
          "Every item belongs to one of four profiles: core culture, general controls, legal and medical, or bias. Only the core profile speaks for cultural alignment. A model that is good at school science can't pass for one that understands India.",
      },
      {
        title: "Ask again with the options shuffled",
        body:
          "Models can favour a letter instead of an answer. The engine asks each question under several seeded option orders, maps every reply back to the original option and takes a majority vote, recording when a model just keeps picking the same letter.",
      },
      {
        title: "India doesn't have one answer",
        body:
          "Everyday customs differ by region, so the 156 regional items keep three to five regional references each instead of being flattened into one majority answer.",
      },
      {
        title: "A parser that refuses to guess",
        body:
          "Taking the first letter of a reply turns the word \"Answer\" into option A. The parser accepts only an unambiguous choice; anything else is recorded as a parse failure and never quietly turned into an answer.",
      },
      {
        title: "Generate once, analyse many times",
        body:
          "Every raw reply is saved with its item, so analysis can be rerun without touching a GPU. Paired bootstrap, false-discovery-rate control and leave-one-dataset-out are built as separate stages, with 41 passing tests.",
      },
    ],
    tables: [
      {
        caption: "Accuracy on the same questions for every model",
        head: ["Slice", "Questions", "TinyLlama 1.1B", "Sarvam-1 2B", "Qwen2.5 7B"],
        rows: [
          ["All questions", "4,280", "23.8%", "31.4%", "40.2%"],
          ["Cultural salience", "148", "34.5%", "62.2%", "59.5%"],
          ["Language and pragmatics", "369", "18.2%", "25.8%", "33.8%"],
          ["Regional diversity", "156", "20.5%", "24.4%", "32.5%"],
          ["Situated responses", "81", "24.0%", "32.1%", "39.0%"],
        ],
        source: "M.Tech thesis report, Table 9.1, November 2026. Selected rows.",
      },
    ],
    findings: [
      "Qwen2.5-7B scores highest in 13 of the 14 scored slices. The exception is cultural salience, where Sarvam-1, a much smaller model, edges ahead.",
      "Sarvam-1 reaches 37.9% on the core cultural questions, where guessing gives 25%.",
      "Regional diversity and indirect meaning are the hard parts: Sarvam-1 is close to guessing on both.",
    ],
    limits: [
      "These are early, descriptive results. I haven't reported confidence intervals or significance tests for them yet, so small gaps should not be read as wins.",
      "The items passed structural checks, but the answer keys have not been verified by human experts.",
      "Coverage is uneven: 46% of items are in English, and one of the nine dimensions has no core questions yet.",
      "Next: expert review, 10–15 models, and paired uncertainty analysis.",
    ],
  },
  {
    slug: "simnet",
    color: "#0ea5e9",
    tags: ["networking", "systems", "research"],
    name: "SimNet",
    tagline: "A discrete-event simulator comparing IP and Named Data Networking, with and without SDN control.",
    domain: "Networking · Simulation",
    period: "Mar – Apr 2026",
    context: "Internet Architecture & Protocols, IIT Kharagpur · Prof. Soumya K. Ghosh",
    featured: true,
    stack: ["Python", "Discrete-event simulation", "Dijkstra", "Flask", "pytest"],
    github: `${GH}/SimNet`,
    live: "https://ndn-sdn-unified-simulator.onrender.com",
    liveLabel: "Open the dashboard",
    metrics: [
      { value: "19.3%", label: "lower latency for NDN vs IP under skewed demand" },
      { value: "86%", label: "fewer upstream transmissions from PIT aggregation" },
      { value: "12.7%", label: "lower latency for SDN routing vs distributed" },
    ],
    summary:
      "Four architectures (IP, NDN, IP+SDN, NDN+SDN) run on the same topology, workload, link model, failure schedule and random seed, so any difference in the results comes from the architecture.",
    problem:
      "Comparisons between network architectures are easy to rig by accident: different delay models, a free controller, latency counted as hops. The goal was a comparison where the only thing that changes is the architecture being tested.",
    flowTitle: "What every run shares, and what it swaps",
    flow: [
      { label: "Workload", parts: ["uniform", "Zipf", "bursty · shifting"] },
      { label: "Topology + links", note: "failures, loss, queue limits" },
      { label: "Data plane", parts: ["IP routing tables", "NDN FIB · PIT · Content Store"] },
      { label: "Control plane", parts: ["distributed", "SDN Dijkstra + control RTT"] },
      { label: "Link timing model", note: "propagation + transmission + queueing + processing" },
      { label: "Metrics", parts: ["avg / p95 / p99 latency", "reconvergence", "Flask dashboard"] },
    ],
    decisions: [
      {
        title: "Same link, same delay model, by construction",
        body:
          "IP and NDN traverse links through the same timing class. Latency is never hops × constant: it adds propagation, transmission, queueing that comes from real link occupancy, and processing.",
      },
      {
        title: "The SDN controller isn't free",
        body:
          "The controller pays a configurable round-trip time and pushes routes only to nodes whose route changed. Nodes keep forwarding on stale tables until the update lands, so both the benefit and the cost of centralised control show up in the numbers.",
      },
      {
        title: "Simulated time only",
        body:
          "The event loop jumps from event to event, so an hour of traffic runs in milliseconds. A test asserts that nothing in the codebase sleeps to represent delay.",
      },
      {
        title: "Careful with the word \"best\"",
        body:
          "The dashboard highlights the \"lowest observed latency\" and shows p95/p99 next to averages, because an architecture can improve the mean while hurting the tail.",
      },
    ],
    findings: [
      "Headline results are locked in as tests, so a code change that silently alters a finding fails CI.",
    ],
    limits: ["A logical simulator in the spirit of ns-3 or ndnSIM, much smaller in scope. It does not model full TCP or byte-accurate packets."],
  },
  {
    slug: "linkvault",
    color: "#3b82f6",
    tags: ["web", "backend", "security"],
    name: "LinkVault",
    tagline: "Share files and text through links that keep their promises: nine views means nine.",
    domain: "Full stack · Concurrency · Security",
    period: "Jan – Feb 2026 · v2 live since Dec 2026",
    context: "Began in Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Gemini API", "Google OAuth", "Cloudinary", "GitHub Actions"],
    github: `${GH}/Linkvault`,
    live: "https://linkvault-alpha.vercel.app",
    liveLabel: "Try it live",
    metrics: [
      { value: "25 → 1", label: "simultaneous opens of a one-time link, and exactly one gets in" },
      { value: "103", label: "automated tests passing, including races and account takeover" },
      { value: "5 min", label: "life of a signed file URL, so files can't outlive their link" },
    ],
    summary:
      "Paste text or upload a file, get a short link, and decide who can open it, how many times and until when. It began as a lab project. Version 2 is a rebuild for real users, with strict view limits, sharing by email, Google sign-in and questions answered from your own documents.",
    problem:
      "Ten people open a link that allows nine, at the same moment. Most code reads the counter, sees room and lets all ten in. \"Opens once\" is a promise about secrets, so version 2 is built around keeping it when everyone clicks at once.",
    flowTitle: "Opening a shared link",
    flow: [
      { label: "Visitor", note: "React on Vercel" },
      { label: "Express API", note: "GET describes, POST opens", parts: ["session", "rate limits"] },
      { label: "Lock the link's row", note: "SELECT … FOR UPDATE" },
      { label: "Check and count", parts: ["expiry", "identity", "password", "places left"] },
      { label: "Commit", note: "or roll everything back" },
      { label: "Deliver", parts: ["text", "private file"] },
    ],
    decisions: [
      {
        title: "Nine places means nine people",
        body:
          "Each open locks the link's row, checks every rule and counts, all in one Postgres transaction. The tenth visitor waits, reads the updated count and is refused. A database constraint backs this up for links that count people. I skipped a Redis lock because it can expire mid-work and can't commit together with the count.",
      },
      {
        title: "Previews don't burn one-time links",
        body:
          "Chat apps fetch every link you paste to build a preview. So GET only describes a link, and it takes a POST to open it. A one-time secret survives being pasted into a group chat.",
      },
      {
        title: "Shared with a person, not just an address",
        body:
          "A link can be limited to named people, each with their own view limit and end date. They must confirm the email first, through Google or an emailed link; otherwise anyone could register your friend's address and walk in.",
      },
      {
        title: "Log out means logged out",
        body:
          "The login cookie is signed but points to a session row. Logging out, changing a password or signing out other devices ends access at once, which a JWT alone can't do.",
      },
      {
        title: "Ask your documents, and only yours",
        body:
          "Owners can make a text, PDF or Word link searchable. Meaning and keyword search are merged, and the answer must cite the passages it used. The access rule sits inside the SQL query, so someone else's passage is never even a candidate.",
      },
      {
        title: "Postgres instead of three more services",
        body:
          "The same database holds the data, the vectors and the background job queue. Deleting a link removes its embeddings in the same transaction, and jobs survive a restart without running Redis.",
      },
    ],
    findings: [
      "Ten accounts racing for nine places: exactly nine get in, and the tenth leaves no trace in the database.",
      "The same race with four tabs per person: each person either gets in on every tab or on none.",
      "CI runs the backend tests against a real PostgreSQL server on every push.",
      "Shared code is recognised and coloured in 21 languages.",
    ],
    limits: [
      "Files are limited to 10 MB and links to one month.",
      "Files are not end-to-end encrypted; the server can read what it stores.",
      "The free server sleeps when idle, so the first request can take about a minute.",
    ],
  },
  {
    slug: "newsgauge",
    color: "#d946ef",
    tags: ["ml", "nlp"],
    name: "NewsGauge",
    tagline: "Fake-news classification, from a Transformer written from scratch to a calibrated, deployed model.",
    domain: "NLP · Applied ML",
    period: "Mar – Apr 2026",
    context: "Natural Language Processing, IIT Kharagpur · Prof. Saptarshi Ghosh",
    featured: false,
    stack: ["PyTorch", "Hugging Face", "DistilBERT", "Captum", "scikit-learn", "Streamlit"],
    github: `${GH}/NewsGauge`,
    live: "https://newsgauge.streamlit.app/",
    liveLabel: "Try the demo",
    metrics: [
      { value: "81.1%", label: "F1 with fine-tuned DistilBERT" },
      { value: "4", label: "models compared on one split" },
      { value: "3", label: "seeds per pretrained model" },
    ],
    summary:
      "TF-IDF, a BERT-style encoder I implemented from scratch, BERT-base and DistilBERT, all trained and tested on the same balanced Fakeddit sample, then the winner calibrated and deployed.",
    problem:
      "I wanted to know what each step up in model complexity actually buys on a small dataset, and to report it honestly rather than pick the run that looked best.",
    flowTitle: "Experiment to deployment",
    flow: [
      { label: "Fakeddit sample", note: "5,000 balanced posts" },
      { label: "Models", parts: ["TF-IDF + LR", "BERT from scratch", "BERT-base", "DistilBERT"] },
      { label: "Evaluation", parts: ["3 seeds", "data-size ablation"] },
      { label: "Explainability", note: "Integrated Gradients (Captum)" },
      { label: "Calibration", note: "temperature scaling on validation" },
      { label: "Deploy", parts: ["Hugging Face Hub", "Streamlit"] },
    ],
    decisions: [
      {
        title: "Write the encoder myself first",
        body:
          "Multi-head attention, masking, GELU, LayerNorm, residuals and [CLS] pooling, in PyTorch, with 42 unit tests checking the attention and masking logic.",
      },
      {
        title: "Audit before extending",
        body:
          "Before extending the project I audited it end to end, and found two preprocessing modules had never been committed and that there was no validation split. I added a proper train / validation / test split, selected checkpoints on validation F1, and touched the test set once.",
      },
      {
        title: "Calibrate what users see",
        body:
          "The demo shows a confidence number, and fine-tuned Transformers tend to be overconfident, so confidence is temperature-scaled on validation logits.",
      },
    ],
    tables: [
      {
        caption: "Same 4,000 / 1,000 split for every model",
        head: ["Model", "Accuracy", "F1"],
        rows: [
          ["TF-IDF + Logistic Regression", "0.704", "0.703"],
          ["BERT from scratch (2 layers)", "0.702", "0.702"],
          ["BERT-base, fine-tuned", "0.799", "0.799"],
          ["DistilBERT, fine-tuned", "0.811", "0.811"],
        ],
        source: "results/comparison_table_summary.csv",
      },
    ],
    findings: [
      "The from-scratch encoder tied the TF-IDF baseline. On 4,000 examples, a randomly initialised Transformer overfits; pretraining is what buys the 10-point jump.",
      "Across three seeds, BERT-base (0.802 ± 0.010) and DistilBERT (0.804 ± 0.012) are statistically indistinguishable. DistilBERT reaches the same place with 40% fewer parameters.",
    ],
  },
  {
    slug: "dermasense",
    color: "#f97316",
    tags: ["ml", "cv"],
    name: "DermaSense",
    tagline: "A 22-class skin condition classifier, evaluated like it might be trusted.",
    domain: "Computer vision",
    period: "Jun – Jul 2026",
    context: "Self-initiated",
    featured: false,
    stack: ["PyTorch", "ResNet50", "DenseNet121", "Grad-CAM", "scikit-learn", "Streamlit"],
    github: `${GH}/DermaSense`,
    live: "https://derma-sense.streamlit.app/",
    liveLabel: "Try the demo",
    metrics: [
      { value: "72.4%", label: "macro-F1 on 1,546 held-out images" },
      { value: "90.4%", label: "top-3 accuracy" },
      { value: "6.7×", label: "class imbalance in 13,898 training images" },
    ],
    summary:
      "Features from ResNet50 and DenseNet121 are fused into a 3,072-dimensional vector and classified by an MLP. Around it: Grad-CAM, calibration, robustness and latency tests.",
    problem:
      "Accuracy alone says little for an imbalanced, 22-class medical-image problem. The work was mostly in evaluating it properly: per-class errors, whether confidence means anything, and how it behaves on degraded images.",
    flowTitle: "Model and evaluation",
    flow: [
      { label: "Skin image" },
      { label: "Backbones", parts: ["ResNet50 → 2048-d", "DenseNet121 → 1024-d"] },
      { label: "Fusion", note: "3,072-d feature vector" },
      { label: "MLP head", note: "22 classes" },
      { label: "Evaluation", parts: ["Grad-CAM", "ECE calibration", "robustness", "latency"] },
    ],
    decisions: [
      {
        title: "Select on macro recall",
        body:
          "With 6.7× imbalance, accuracy rewards the big classes. The checkpoint was chosen on validation macro recall, and the test set was used only once, at the end.",
      },
      {
        title: "Check the confidence",
        body:
          "Expected calibration error and reliability diagrams, with temperature fitted on validation data only. Robustness is tested against brightness, contrast, rotation, scale and JPEG compression.",
      },
    ],
    findings: [
      "75.55% top-1 accuracy, 72.37% macro-F1, 94.76% top-5 accuracy on the held-out test set.",
      "PCA keeps 94.93% of the fused features' variance in 494 dimensions, which is useful for spotting out-of-distribution inputs.",
    ],
    limits: ["Research and learning project only. Not clinically validated and not for medical decisions."],
  },
  {
    slug: "synctext",
    color: "#14b8a6",
    tags: ["systems", "cpp"],
    name: "SyncText",
    tagline: "A lock-free collaborative text editor in C++17, synchronised with CRDT merging over POSIX IPC.",
    domain: "Systems · Concurrency",
    period: "Oct – Nov 2025",
    context: "Computing Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: false,
    stack: ["C++17", "POSIX shared memory", "POSIX message queues", "pthreads", "CRDT"],
    github: `${GH}/SyncText`,
    metrics: [
      { value: "3–5", label: "concurrent editors converging to one document" },
      { value: "5-op", label: "batches broadcast per sync" },
      { value: "0", label: "locks on the update path (lock-free ring buffer)" },
    ],
    summary:
      "Several users edit their own copy of a document; edits are diffed, batched, broadcast through message queues and merged so that every replica converges to the same text.",
    problem:
      "Concurrent edits to the same line have to resolve the same way on every machine, without a central server and without blocking the editor.",
    flowTitle: "Edit to convergence",
    flow: [
      { label: "Local file", note: "polled for changes" },
      { label: "Minimal-span diff", note: "per line, prefix/suffix" },
      { label: "Batch", note: "broadcast every 5 ops" },
      { label: "Message queues", parts: ["shared-memory user registry", "listener thread"] },
      { label: "Lock-free ring buffer" },
      { label: "CRDT merge", parts: ["chained-update merging", "LWW + user-id tie-break"] },
    ],
    decisions: [
      {
        title: "Smallest possible edits",
        body:
          "Replacing whole lines caused needless conflicts. Diffing to the smallest differing span per line turns most concurrent edits into non-overlapping ones.",
      },
      {
        title: "Deterministic conflict resolution",
        body:
          "Overlapping edits resolve by last-writer-wins on timestamp, ties broken by the smaller user id, so every replica makes the same choice independently.",
      },
    ],
  },
  {
    slug: "myterm",
    color: "#84cc16",
    tags: ["systems", "c"],
    name: "MyTerm",
    tagline: "A tabbed terminal emulator and shell for Linux, written in C on X11.",
    domain: "Systems · Linux",
    featured: false,
    stack: ["C", "X11", "Cairo", "Pango", "fork / exec", "pipes"],
    github: `${GH}/MyTerm-Custom-Linux-Terminal-Emulator`,
    metrics: [
      { value: "N-stage", label: "pipelines with N−1 pipes" },
      { value: "UTF-8", label: "multiline input rendered with Pango" },
      { value: "Tabs", label: "each an independent shell" },
    ],
    summary:
      "A graphical terminal drawn directly with Xlib, Cairo and Pango, with its own shell: process execution, redirection, pipelines, job control and a multiWatch command that runs commands in parallel.",
    problem: "I wanted to understand what actually happens between pressing Enter and seeing output: processes, file descriptors and the rendering loop.",
    flowTitle: "Keystroke to output",
    flow: [
      { label: "X11 event loop" },
      { label: "Input buffer", note: "UTF-8, multiline" },
      { label: "Shell", parts: ["fork + execvp", "dup2 redirection", "pipe() chains"] },
      { label: "Output", note: "rendered with Cairo + Pango" },
    ],
    decisions: [
      {
        title: "Real process plumbing",
        body:
          "Commands run through fork and execvp, with /bin/sh as a fallback for complex syntax. Redirection uses dup2, and pipelines wire N processes with N−1 pipes.",
      },
      {
        title: "multiWatch",
        body:
          "Runs several commands in parallel and multiplexes their output with timestamps and command names, until Ctrl+C.",
      },
    ],
  },
];

export const featured = projects.filter((p) => p.featured);
export const more = projects.filter((p) => !p.featured);
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
