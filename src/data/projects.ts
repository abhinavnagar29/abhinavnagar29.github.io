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
  // Full feature list. `added` items get the `addedLabel` tag.
  features?: { addedLabel?: string; groups: { title: string; items: string[]; added?: string[] }[] };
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
    slug: "kaven",
    color: "#6366f1",
    tags: ["ai", "agents", "systems", "security", "cpp", "llm"],
    name: "Kaven",
    tagline: "A local-first AI agent with a purpose-built execution loop, Linux sandbox, evaluation harness and C++ inference engine.",
    domain: "AI agents · Systems",
    period: "Dec 2026 – present",
    context: "Self-initiated",
    featured: true,
    stack: ["Python", "C", "C++", "FastAPI", "PostgreSQL", "llama.cpp", "Landlock", "seccomp", "AVX2", "Docker", "GitHub Actions"],
    github: `${GH}/kaven`,
    metrics: [
      { value: "53 → 83%", label: "agent task success on 30 tasks, with the same model" },
      { value: "5 ms", label: "startup time for the C sandbox" },
      { value: "13.7", label: "tokens/s on CPU from the C++ engine (llama.cpp: 12.6)" },
    ],
    summary: "Kaven is a personal AI assistant that runs on a 4-billion-parameter model within 4 GB of GPU memory. It edits code, operates the desktop and browser, and answers from private records. The agent loop, sandbox, evaluation harness, model gateway, search index and an inference engine are implemented from scratch rather than imported.",
    problem: "Small local models fail often, and an agent with file, shell and browser access turns those failures into real side effects. Kaven treats the model as an unreliable component: errors are caught in the loop, contained by the sandbox, and measured by a repeatable evaluation.",
    features: {
      groups: [
        {
          title: "Coding agent",
          items: [
            "Diagnoses and fixes defects on an isolated copy of the project",
            "Verifies each change with tests before requesting approval",
            "Explains codebases with verified line references"
          ]
        },
        {
          title: "Desktop and browser",
          items: [
            "Installs software, changes settings and manages files on Ubuntu and Windows",
            "Operates a real browser across tabs and forms",
            "Requires approval before sending data and stops at payment"
          ]
        },
        {
          title: "Research and travel",
          items: [
            "Reads source pages, cites them and counts independent confirmations",
            "Removes figures that no retrieved page supports",
            "Builds itineraries from map data, with offline navigation"
          ]
        },
        {
          title: "Memory and private data",
          items: [
            "BM25 index with spelling correction, built from scratch",
            "Optional semantic retrieval with reciprocal rank fusion",
            "AES-256-GCM vault that is never exposed to a model"
          ]
        },
        {
          title: "Model gateway",
          items: [
            "Single interface to llama.cpp, Ollama, Groq and the C++ engine",
            "Ordered fallback with per-route circuit breakers",
            "Latency, token and cost metrics for every attempt"
          ]
        },
        {
          title: "Evaluation",
          items: [
            "38 tasks graded by hidden tests, including 8 held out from tuning",
            "Full traces of prompts, tool calls and results",
            "28 recorded runs replayed deterministically in CI"
          ]
        }
      ]
    },
    flowTitle: "One job, from request to result",
    flow: [
      { label: "Request", parts: ["control centre", "phone page"] },
      { label: "Router", note: "mends typos, picks a path", parts: ["answer", "research", "agent job"] },
      { label: "Agent loop", note: "shown 7–14 of 41 tools", parts: ["one step at a time", "test after every edit"] },
      { label: "Gateway", parts: ["local model first", "fallback", "circuit breakers"] },
      { label: "Sandbox", note: "570 lines of C", parts: ["namespaces", "Landlock · seccomp", "cgroups"] },
      { label: "Approval + record", parts: ["one click to apply", "replayable trace"] },
    ],
    decisions: [
      {
        title: "Improve the loop before the model",
        body: "Trace analysis showed that most failures came from the control loop. It now runs tests after every edit, rejects versions that have already failed, and cannot finish without a passing command. With the same model and the same 30 tasks, success rose from 16 to 25, with 9 fixed and no regressions (p = 0.004)."
      },
      {
        title: "Mandatory isolation for generated code",
        body: "Model-written code runs in a 570-line C sandbox that layers namespaces, Landlock, seccomp and cgroups, with no network and no access to user files. It starts in about 5 ms and is covered by 76 attack and compatibility tests. On Linux, code is never run without that isolation."
      },
      {
        title: "Data-flow control against prompt injection",
        body: "Once a job reads private data, every tool capable of sending data out is disabled for the rest of that job. The rule is enforced in code, so it holds even if the model is manipulated by content it reads."
      },
      {
        title: "A from-scratch inference engine",
        body: "About 900 lines of C++ implement a GGUF reader, BPE tokenizer, grouped-query attention, KV cache and AVX2 kernels for quantised weights. Tokenisation matches llama.cpp on all 89,682 test tokens. Profiling shows generation is bound by memory bandwidth, since each token reads 2.3 GB of weights."
      },
      {
        title: "Failover only before the first token",
        body: "The gateway may switch models until output begins, and never afterwards, which prevents two models from contributing to one answer. With the primary model offline, 200 of 200 requests were served."
      },
      {
        title: "Semantic search kept optional",
        body: "On a 3,000-document benchmark, hybrid retrieval reached 65.3% recall@1 against 68.2% for BM25, at much higher latency. It remains available for paraphrased queries and is disabled by default."
      }
    ],
    tables: [
      {
        caption: "Agent tasks solved, marked by hidden tests",
        head: ["", "Code (20)", "Everyday (10)", "Fresh code (8)"],
        rows: [
          ["Before, fine-tuned 4B", "12", "4", "not yet written"],
          ["Now, fine-tuned 4B", "16", "9", "6"],
          ["Now, base Qwen3.5-4B", "15", "9", "6"],
        ],
        source: "evals/agent/results, one run per task",
      },
      {
        caption: "C++ engine compared with llama.cpp (Qwen3 4B, CPU only)",
        head: ["", "C++ engine", "llama.cpp"],
        rows: [
          ["Writing", "13.7 tokens/s", "12.6 tokens/s"],
          ["Reading a prompt", "22 tokens/s", "50 tokens/s"],
          ["Average distance from the exact score", "0.136", "0.151"],
        ],
        source: "engine/README.md. Measured under background load; treat speeds as comparable.",
      },
    ],
    findings: [
      "On 8 held-out tasks with 5 runs each, the agent solved 27 of 40 attempts (95% CI 52% to 80%). This is the fairest estimate, as these tasks were never used for tuning.",
      "Spelling correction raised recall@1 on misspelled queries from 29.5% to 38.3% across 84,577 documents.",
      "Fine-tuning produced no measurable change in task success (p = 1.0); the loop improvements did.",
      "789 automated tests, with architecture decision records covering each major choice."
    ],
    limits: [
      "The sandbox requires Linux. On Windows, the agent asks for approval before running code.",
      "Two of the eight held-out tasks remain unsolved.",
      "Kernel vulnerabilities are outside the sandbox's threat model."
    ],
  },
  {
    slug: "flexql",
    color: "#f59e0b",
    tags: ["systems", "databases", "cpp"],
    name: "FlexQL",
    tagline: "A SQL database engine in C++17 with write-ahead logging, crash recovery and a custom wire protocol.",
    domain: "Databases · Systems",
    period: "Feb – Mar 2026",
    context: "Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["C++17", "CMake", "POSIX sockets", "poll()", "WAL", "PGO / LTO"],
    github: `${GH}/FlexQL`,
    live: "https://abhinavnagar29.github.io/flexql/",
    liveLabel: "Run it in your browser",
    metrics: [
      { value: "1.85M", label: "rows/s insert throughput, 10M-row benchmark" },
      { value: "5.4 s", label: "to insert 10,000,000 rows" },
      { value: "22 / 22", label: "benchmark unit tests passing" },
    ],
    summary: "FlexQL runs embedded or as a server. It supports CREATE, INSERT, SELECT, WHERE and INNER JOIN, persists data through a write-ahead log with snapshot checkpoints, and serves concurrent clients over Unix sockets or TCP.",
    problem: "The client API and benchmark harness were fixed by the assignment; the engine design was open. The goal was high insert throughput without giving up durability, which made row layout, log writes and protocol overhead the main engineering concerns.",
    features: {
      groups: [
        {
          title: "SQL engine",
          items: [
            "CREATE, INSERT, SELECT, WHERE and INNER JOIN",
            "Multi-row batched inserts",
            "Validation and error reporting for malformed SQL"
          ]
        },
        {
          title: "Storage",
          items: [
            "Contiguous fixed-width row layout",
            "Append-only string pool per table",
            "Primary-key hash index with O(1) average lookup"
          ]
        },
        {
          title: "Durability",
          items: [
            "Write-ahead logging, enabled by default",
            "Snapshot checkpoints that bound log replay",
            "Crash recovery from snapshot plus log"
          ]
        },
        {
          title: "Networking",
          items: [
            "Automatic Unix socket or TCP selection",
            "Length-framed wire protocol",
            "Connection multiplexing with poll()"
          ]
        },
        {
          title: "Client API",
          items: [
            "C/C++ client library and interactive shell",
            "Thread-safe connection handles",
            "Zero-copy result streaming"
          ]
        },
        {
          title: "Performance",
          items: [
            "Preallocation and lazy index construction",
            "SELECT caching on client and server",
            "Profile-guided and link-time optimisation"
          ]
        }
      ]
    },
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
        title: "Fixed-width rows with a string pool",
        body: "Each row is one contiguous block of 8 bytes per column. Strings are stored as offset and length pairs into an append-only pool, so inserts avoid per-row allocation. The cost is that INT and DECIMAL share one numeric representation and the pool is never compacted."
      },
      {
        title: "One client, three transports",
        body: "The client tries a Unix domain socket, then TCP, then an in-process engine. The same benchmark binary runs against a local server, a remote server or no server, without configuration."
      },
      {
        title: "Concurrent connections, serialised execution",
        body: "The server multiplexes clients with poll() and executes queries one at a time. This keeps shared state simple and execution deterministic, at the cost of parallel query throughput."
      },
      {
        title: "Configurable durability",
        body: "Every write is logged by default, and snapshots limit replay time after a crash. Per-write fsync is opt-in because of its throughput cost, and the trade-off is documented."
      },
      {
        title: "Optimising the insert path",
        body: "Throughput came from batching, preallocation, lazy indexing, and profile-guided optimisation with LTO."
      }
    ],
    findings: [
      "10,000,000 rows inserted in 5,411 ms on the official benchmark harness (1,848,087 rows/s).",
      "All 22 benchmark unit tests pass, covering joins, empty results and invalid SQL.",
      "21 of 21 automated durability runs pass, both in-process and against the server.",
      "Persistence tests verify recovery through log replay and snapshots."
    ],
    limits: [
      "WHERE supports a single predicate; AND and OR are out of scope.",
      "Serialised execution means throughput does not scale with cores on a single engine."
    ],
  },
  {
    slug: "omnistream",
    color: "#8b5cf6",
    tags: ["backend", "ml", "databases"],
    name: "OmniStream",
    tagline: "A cross-domain recommendation service with two-stage retrieval, learned ranking and automated retraining.",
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
    summary: "OmniStream serves recommendations across five content domains. Semantic search, collaborative filtering and a two-tower model generate candidates; a learned ranker and an MMR diversity pass order them. It is delivered as an authenticated API with an event pipeline and scheduled retraining.",
    problem: "Items in different domains share no interaction history, so relevance has to come from content and behaviour combined. The system also had to operate as a service: retrain without supervision, and never promote a model that performs worse.",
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
        title: "Two-tower retrieval implemented in NumPy",
        body: "The retriever is trained with a hand-written forward and backward pass and an in-batch softmax (InfoNCE) loss. Implementing the gradients directly gave full control over, and a clear view of, a standard large-scale retrieval architecture."
      },
      {
        title: "Retraining behind a promotion gate",
        body: "A scheduled job retrains the collaborative filter, the two-tower model and the ranker, then evaluates them offline. A new model is promoted only if nDCG@10 falls by no more than 3%; otherwise the previous artifacts are restored. Rollback was verified with a forced regression and file checksums, and every decision is logged."
      },
      {
        title: "Distilled ranker in production",
        body: "A LightGBM LambdaMART model acts as teacher for a linear student (R² = 0.92). The student runs inside the Node service, which removes a Python dependency from the request path."
      },
      {
        title: "Fault-tolerant event processing",
        body: "Events flow through Redis Streams with consumer groups, retries and a dead-letter queue. Messages held by a failed consumer are reclaimed with XAUTOCLAIM, a path covered by an automated test."
      },
      {
        title: "Typo-tolerant search",
        body: "Typeahead ranks by trigram similarity on a GIN index, at about 8 ms per query over 10,000+ items. Outdated in-flight requests are cancelled on each keystroke."
      }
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
      "The two-tower model reaches 0.897 Recall@200 over the full catalog, the best of any single retriever.",
      "Dividing a fixed candidate budget evenly across retrievers underperformed the two-tower model alone at every K.",
      "Sampled-negative precision overstates quality, so full-catalog recall is reported alongside it.",
      "82 automated tests cover authentication, rate limiting, worker recovery and malformed input."
    ],
    limits: [
      "Interactions are simulated (300 users, about 33,000 events). Catalog data is real for four of the five domains.",
      "End-to-end browser tests and fairness analysis are not yet implemented."
    ],
  },
  {
    slug: "lazy-planner",
    color: "#10b981",
    tags: ["ai", "backend", "agents"],
    name: "Lazy Planner",
    tagline: "A LangGraph scheduling agent for Google Calendar with validated tools, explicit confirmation and auditable execution.",
    domain: "Agentic AI · Backend",
    period: "Feb – Mar 2026",
    context: "Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["Python", "LangGraph", "Gemini", "FastAPI", "Google Calendar API", "SQLite", "React", "pytest", "GitHub Actions", "Docker"],
    github: `${GH}/LazyPlanner`,
    metrics: [
      { value: "80", label: "pytest tests with mocked LLM and Calendar API" },
      { value: "21", label: "agent evaluation scenarios run in CI" },
      { value: "1", label: "function with permission to modify a calendar" },
    ],
    summary: "Lazy Planner creates, moves and cancels meetings from natural-language requests through Telegram or a web app. It checks Google Calendar for conflicts, proposes a change and executes it only after explicit confirmation. Conversations persist across requests.",
    problem: "A language model cannot verify calendar state and should not write to it unsupervised. The engineering work lies in the surrounding controls: argument validation, durable conversation state, a confirmation step, and recorded failures.",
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
        body: "Tools validate arguments, check conflicts and store a pending action. A single function can modify the calendar, and it is reachable only after the graph's interrupt returns an explicit approval."
      },
      {
        title: "Deterministic confirmation",
        body: "Confirmation replies are parsed with fixed rules instead of a model call, so the one irreversible decision does not depend on model interpretation. Ambiguous replies prompt again and the action stays paused."
      },
      {
        title: "Separating side effects from interrupts",
        body: "LangGraph restarts an interrupted node from the beginning on resume, which caused duplicate pending actions in an early version. Moving tool execution and confirmation into separate nodes resolved it, and a regression test covers the case."
      },
      {
        title: "Explicit execution states",
        body: "Every action moves from PENDING to EXECUTING, then to EXECUTED or FAILED, or is REJECTED. Success is recorded only after the Calendar API responds; exceptions are stored with their cause and an audit entry."
      },
      {
        title: "OAuth and credential handling",
        body: "State tokens are single-use and expire, which protects the callback from CSRF. Refresh tokens are encrypted per user, logs redact secrets, and timezone arithmetic is done in code."
      }
    ],
    findings: [
      "Migrating from a custom state machine to LangGraph removed a duplicated source of conversation state.",
      "CI runs the backend tests, the evaluation harness and the frontend build on every push."
    ],
  },
  {
    slug: "indiclens",
    color: "#f43f5e",
    tags: ["ml", "research", "llm"],
    name: "IndicLens",
    tagline: "An end-to-end benchmark for the cultural alignment of large language models in Indian contexts.",
    domain: "Research · LLM evaluation",
    period: "May 2026 – present",
    context: "M.Tech thesis, IIT Kharagpur · Advisor: Prof. Ritesh Sarkhel",
    featured: true,
    stack: ["Python", "vLLM", "Hugging Face Transformers", "SLURM", "LLM-as-judge", "statsmodels", "pytest"],
    github: `${GH}/IndicLens`,
    metrics: [
      { value: "4,869", label: "items from 31 source groups in the November 2026 build, in 25 languages" },
      { value: "9", label: "dimensions of cultural alignment" },
      { value: "27", label: "models supported by the inference engine" },
    ],
    summary: "IndicLens measures how well language models handle Indian cultural context. It combines an evaluation framework, a unified benchmark, a scalable inference engine and a statistical analysis suite, all designed and built as part of my M.Tech thesis.",
    problem: "Fluent output can conceal culturally incorrect answers. Asked how to sell a house in Bengaluru, a model may describe closing attorneys when the process involves an Encumbrance Certificate and the Sub-Registrar. Existing datasets cover knowledge, language, bias or law in isolation; IndicLens evaluates them in one system with clearly separated scores.",
    features: {
      addedLabel: "v20",
      groups: [
        {
          title: "Framework",
          items: [],
          added: [
            "Four pillars and nine dimensions of cultural alignment",
            "Cross-cutting lenses: evidence, fairness, individual agency and cue sensitivity",
            "Separate profiles for core culture, controls, professional domains and bias"
          ]
        },
        {
          title: "Benchmark",
          items: [
            "Cultural knowledge, language, law, medicine, bias and hate speech in one schema",
            "Source and language recorded for every item",
            "Source-specific adapters that normalise answer formats"
          ],
          added: [
            "Expanded from 1,990 to 4,869 items, and from 16 to 53 schema fields",
            "266 new items on values, change, situated response and conflict",
            "Multiple regional reference answers",
            "298 duplicates removed",
            "4,480 records passed structural validation"
          ]
        },
        {
          title: "Inference engine",
          items: [
            "27 registered models, global and Indian",
            "vLLM backend with Hugging Face fallback and 4-bit support",
            "GPU-aware precision selection",
            "Sharded execution on SLURM"
          ]
        },
        {
          title: "Scoring",
          items: [
            "Answer keys excluded from prompts",
            "Seeded option permutation with majority voting",
            "Position-bias detection",
            "Unparseable responses scored as failures"
          ],
          added: [
            "Offline rescoring of saved responses"
          ]
        },
        {
          title: "Judging and bias",
          items: [
            "LLM judge for factual accuracy, cultural fit and fluency",
            "Judge reliability tests: order, repeatability, length and model family",
            "BBQ-style stereotype score from -1 to +1"
          ]
        },
        {
          title: "Statistics",
          items: [
            "Exact McNemar tests and paired bootstrap",
            "GEE and GLMM models for clustered items",
            "Benjamini-Hochberg false discovery rate control",
            "Six composition-sensitivity checks",
            "Item-level diagnostics",
            "12-stage validation before analysis"
          ]
        }
      ]
    },
    flowTitle: "From question to scorecard",
    flow: [
      { label: "Framework", note: "4 pillars, 9 dimensions" },
      { label: "Benchmark", note: "one schema for every source", parts: ["31 source groups", "53 fields", "deduplicated"] },
      { label: "Inference", parts: ["vLLM or HF", "SLURM, sharded", "4-bit option"] },
      { label: "Scoring", parts: ["shuffled options", "3-axis LLM judge", "bias score"] },
      { label: "Statistics", parts: ["paired bootstrap", "GEE", "FDR control"] },
      { label: "Dashboard", parts: ["leaderboard", "per dimension", "per language"] },
    ],
    decisions: [
      {
        title: "Nine dimensions in place of one score",
        body: "Knowledge, salience, pragmatics, context, values, regional diversity, change over time, situated response and conflict are measured separately, so results show where a model succeeds and where it fails."
      },
      {
        title: "Separate evaluation profiles",
        body: "Core culture, general controls, professional domains and bias are reported independently. Strong general reasoning therefore cannot be mistaken for cultural understanding."
      },
      {
        title: "Regional variation as ground truth",
        body: "Customs differ across India, so regional items carry three to five reference answers in place of a single majority view. Another 266 items were written to cover values, change, situated response and conflict."
      },
      {
        title: "Controlling for position bias",
        body: "Each question runs under several seeded option orders. Responses are mapped back to the original options and resolved by majority vote, and models that favour a fixed letter are flagged."
      },
      {
        title: "A validated LLM judge",
        body: "Open-ended responses are scored on factual accuracy, cultural fit and fluency. A dedicated suite tests the judge for prompt-order effects, repeatability, length preference and same-family preference."
      },
      {
        title: "Dedicated bias measurement",
        body: "Accuracy does not capture stereotyping. A separate score from -1 to +1 measures how often a model selects the stereotyped group when it commits to an answer."
      },
      {
        title: "Testing the stability of rankings",
        body: "Six checks, including equal weighting, leave-one-dataset-out and resampling, show whether a ranking depends on benchmark composition. Item diagnostics identify questions that models consistently miss in the same way."
      },
      {
        title: "Inference decoupled from analysis",
        body: "Raw responses are stored, so analysis can be repeated without a GPU. A validator checks inputs before any statistics run, an orchestrator manages the stages, and 41 unit tests cover the computations."
      }
    ],
    tables: [
      {
        caption: "First comparison (November 2026 build): three models, same questions",
        head: ["Slice", "Questions", "TinyLlama 1.1B", "Sarvam-1 2B", "Qwen2.5 7B"],
        rows: [
          ["All questions", "4,280", "23.8%", "31.4%", "40.2%"],
          ["Cultural knowledge", "1,944", "24.5%", "32.1%", "41.2%"],
          ["Cultural salience", "148", "34.5%", "62.2%", "59.5%"],
          ["Language and pragmatics", "369", "18.2%", "25.8%", "33.8%"],
          ["Regional diversity", "156", "20.5%", "24.4%", "32.5%"],
          ["Situated responses", "81", "24.0%", "32.1%", "39.0%"],
          ["Conflict navigation", "40", "27.5%", "45.0%", "48.5%"],
        ],
        source: "M.Tech thesis report, Table 9.1, November 2026. Selected rows.",
      },
    ],
    findings: [
      "The strongest of the three models answered 40.2% of questions correctly, against a 25% random baseline.",
      "Sarvam-1, a 2B model trained for Indian languages, outperformed the 7B Qwen model on cultural salience (62.2% against 59.5%).",
      "Indirect meaning and regional variation were the hardest areas for Sarvam-1, at 25.8% and 24.4%."
    ],
  },
  {
    slug: "simnet",
    color: "#0ea5e9",
    tags: ["networking", "systems", "research"],
    name: "SimNet",
    tagline: "A discrete-event simulator for comparing IP and Named Data Networking under distributed and SDN control.",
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
    summary: "SimNet runs four architectures (IP, NDN, IP+SDN and NDN+SDN) on identical topologies, workloads, link models, failure schedules and random seeds, so differences in results can be attributed to the architecture.",
    problem: "Network architecture comparisons are easily skewed by mismatched delay models, cost-free controllers or latency measured in hops. SimNet holds every condition constant except the architecture under test.",
    features: {
      groups: [
        {
          title: "Architectures",
          items: [
            "IP and NDN forwarding",
            "Distributed routing and centralised SDN control",
            "Identical topology, load, failures and seed across all four"
          ]
        },
        {
          title: "NDN data plane",
          items: [
            "FIB, PIT and Content Store",
            "In-network caching",
            "Interest aggregation for concurrent requests"
          ]
        },
        {
          title: "SDN control plane",
          items: [
            "Dijkstra routing over heterogeneous links",
            "Over 70% lower route cost for affected nodes",
            "Controller round-trip time included in the model"
          ]
        },
        {
          title: "Workloads and failures",
          items: [
            "Uniform, Zipf, bursty and shifting demand",
            "Link failures with measured reconvergence",
            "Packet loss and queue limits"
          ]
        },
        {
          title: "Metrics",
          items: [
            "Average, p95 and p99 latency",
            "Round-trip time and queueing delay",
            "Upstream transmissions and route cost"
          ]
        },
        {
          title: "Dashboard",
          items: [
            "Flask application with asynchronous jobs",
            "SVG topology rendering",
            "Packet trace playback"
          ]
        }
      ]
    },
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
        title: "A shared link model",
        body: "IP and NDN use the same timing model. Latency is the sum of propagation, transmission, processing, and queueing derived from actual link occupancy."
      },
      {
        title: "Realistic controller cost",
        body: "The controller incurs a configurable round-trip time and updates only nodes whose routes changed. Nodes continue on stale tables until an update arrives, so both the benefit and the cost of central control are measured."
      },
      {
        title: "Purely simulated time",
        body: "The event loop advances from event to event, so an hour of traffic completes in milliseconds. A test enforces that no component sleeps to represent delay."
      },
      {
        title: "Tail latency alongside averages",
        body: "p95 and p99 are reported next to the mean, because an architecture can improve average latency while degrading the tail."
      }
    ],
    findings: [
      "Headline results are encoded as tests, so a change that alters a finding fails CI."
    ],
    limits: [
      "SimNet is a logical simulator, narrower in scope than ns-3 or ndnSIM. It does not model full TCP or byte-accurate packets."
    ],
  },
  {
    slug: "linkvault",
    color: "#3b82f6",
    tags: ["web", "backend", "security"],
    name: "LinkVault",
    tagline: "A secure file and text sharing platform with access limits that hold under concurrency.",
    domain: "Full stack · Concurrency · Security",
    period: "Jan – Feb 2026 · v2 live since Dec 2026",
    context: "Began in Design Lab, IIT Kharagpur · Prof. Niloy Ganguly & Prof. Mainack Mondal",
    featured: true,
    stack: ["React", "Node.js", "Express", "PostgreSQL", "pgvector", "Gemini API", "Google OAuth", "JWT", "Cloudinary", "Vercel", "Render", "Neon", "GitHub Actions"],
    github: `${GH}/Linkvault`,
    live: "https://linkvault-alpha.vercel.app",
    liveLabel: "Try it live",
    metrics: [
      { value: "25 → 1", label: "concurrent requests for a one-time link, one admitted" },
      { value: "103", label: "automated tests, including race conditions and account takeover" },
      { value: "5 min", label: "lifetime of each signed file URL" },
    ],
    summary: "LinkVault shares text and files through links with configurable expiry, view limits, passwords and named recipients. Version 2 extends the original platform with transactional access control, Google sign-in, per-recipient permissions and cited question answering over uploaded documents.",
    problem: "A view limit enforced by reading and then updating a counter fails under concurrent requests: several visitors can pass the check before any update is committed. For one-time secrets, that is a security defect. Version 2 enforces every access rule inside a single transaction.",
    features: {
      addedLabel: "v2",
      groups: [
        {
          title: "Sharing",
          items: [
            "Text and file sharing, with or without an account",
            "Short links, custom aliases and QR codes",
            "Syntax highlighting with language detection"
          ],
          added: [
            "Detection for 21 languages, with manual override"
          ]
        },
        {
          title: "Lifetime control",
          items: [
            "Configurable expiry",
            "View limits",
            "One-time links deleted on access",
            "Immediate revocation"
          ],
          added: [
            "Counting per open, per browser or per account"
          ]
        },
        {
          title: "Access control",
          items: [
            "Password protection with bcrypt hashing"
          ],
          added: [
            "Named recipients with individual limits and end dates",
            "Recipients editable after sharing",
            "Recipient lists hidden from other visitors"
          ]
        },
        {
          title: "Accounts",
          items: [
            "Link management dashboard",
            "Claiming of links created anonymously",
            "Password reset"
          ],
          added: [
            "Google sign-in with PKCE, state and nonce",
            "Email verification",
            "Remote session revocation"
          ]
        },
        {
          title: "Document Q&A",
          items: [],
          added: [
            "Question answering over text, PDF and Word files",
            "Hybrid pgvector and keyword search with reciprocal rank fusion",
            "Answers with source citations and PDF page numbers",
            "Password-protected and one-time links excluded from AI processing"
          ]
        },
        {
          title: "Security and operations",
          items: [
            "Automated cleanup of expired content",
            "JWT-signed sessions and parameterised SQL",
            "Soft deletion"
          ],
          added: [
            "Private storage with 5-minute signed URLs",
            "Rate limiting by address, account and link",
            "XSS and CSRF protection",
            "Retried file deletion"
          ]
        }
      ]
    },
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
        title: "Transactional access limits",
        body: "Each request locks the link row, evaluates every rule and records the view in one PostgreSQL transaction, backed by a database constraint. A Redis lock was rejected because it can expire mid-operation and cannot commit atomically with the count."
      },
      {
        title: "Separating preview from access",
        body: "Messaging apps fetch URLs to build previews. GET therefore returns only link metadata, and opening the content requires a POST, so previews never consume a one-time link."
      },
      {
        title: "Verified recipient identity",
        body: "Recipient access requires a confirmed email address, through Google or an emailed link. Without it, anyone could register a recipient's address and gain access."
      },
      {
        title: "Revocable sessions",
        body: "The signed cookie references a server-side session row. Logging out, changing a password or revoking a device takes effect immediately, which a stateless JWT cannot guarantee."
      },
      {
        title: "Access control inside retrieval",
        body: "Semantic and keyword results are fused, and every answer must cite its source passages. The access filter is part of the SQL query, so unauthorised passages are never retrieved."
      },
      {
        title: "PostgreSQL as the single datastore",
        body: "Application data, vectors and the background job queue share one database. Deleting a link removes its embeddings in the same transaction, and jobs survive restarts without a separate queue service."
      }
    ],
    findings: [
      "With ten accounts competing for nine places, exactly nine succeed and the tenth leaves no record.",
      "With four concurrent tabs per user, each user is admitted or refused consistently across all tabs.",
      "CI runs the backend suite against a real PostgreSQL server on every push."
    ],
    limits: [
      "Files are limited to 10 MB and links to one month.",
      "Content is not end-to-end encrypted.",
      "The free-tier server sleeps when idle, so the first request can take about a minute."
    ],
  },
  {
    slug: "newsgauge",
    color: "#d946ef",
    tags: ["ml", "nlp"],
    name: "NewsGauge",
    tagline: "Fake news classification, from a Transformer encoder written in PyTorch to a calibrated, deployed model.",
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
    summary: "NewsGauge compares TF-IDF, a BERT-style encoder implemented from scratch, BERT-base and DistilBERT on the same balanced Fakeddit split. The best model was calibrated and deployed.",
    problem: "The objective was to quantify what each increase in model complexity contributes on a small dataset, and to report the comparison across seeds instead of selecting the best run.",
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
        title: "Encoder implemented from first principles",
        body: "Multi-head attention, masking, GELU, LayerNorm, residual connections and [CLS] pooling are written directly in PyTorch, with 42 unit tests covering attention and masking."
      },
      {
        title: "Corrected evaluation protocol",
        body: "An audit of the initial version found two uncommitted preprocessing modules and no validation split. The project now uses separate train, validation and test sets, selects checkpoints on validation F1, and evaluates the test set once."
      },
      {
        title: "Calibrated confidence",
        body: "Fine-tuned Transformers tend to be overconfident. Because the demo displays a confidence value, it is temperature-scaled on validation logits."
      }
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
      "The from-scratch encoder matched the TF-IDF baseline. With 4,000 training examples, pretraining accounts for the 10-point improvement.",
      "Across three seeds, BERT-base (0.802 ± 0.010) and DistilBERT (0.804 ± 0.012) are statistically indistinguishable, while DistilBERT uses 40% fewer parameters."
    ],
  },
  {
    slug: "dermasense",
    color: "#f97316",
    tags: ["ml", "cv"],
    name: "DermaSense",
    tagline: "A 22-class skin condition classifier with calibration, robustness and explainability analysis.",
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
    summary: "DermaSense fuses ResNet50 and DenseNet121 features into a 3,072-dimensional representation classified by an MLP. The evaluation covers Grad-CAM, calibration, robustness and latency.",
    problem: "Overall accuracy is a weak measure for an imbalanced, 22-class medical imaging task. The evaluation therefore focuses on per-class performance, confidence calibration and behaviour on degraded images.",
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
        title: "Model selection on macro recall",
        body: "With 6.7× class imbalance, accuracy favours the larger classes. Checkpoints were selected on validation macro recall, and the test set was evaluated once."
      },
      {
        title: "Calibration and robustness testing",
        body: "Calibration is assessed with expected calibration error and reliability diagrams, with temperature fitted on validation data. Robustness is tested against changes in brightness, contrast, rotation, scale and JPEG compression."
      }
    ],
    findings: [
      "75.55% top-1 accuracy, 72.37% macro-F1 and 94.76% top-5 accuracy on the held-out test set.",
      "PCA retains 94.93% of feature variance in 494 dimensions, which supports out-of-distribution detection."
    ],
    limits: [
      "A research project. Not clinically validated, and not intended for medical decisions."
    ],
  },
  {
    slug: "synctext",
    color: "#14b8a6",
    tags: ["systems", "cpp"],
    name: "SyncText",
    tagline: "A lock-free collaborative text editor in C++17 with CRDT-based merging over POSIX IPC.",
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
    summary: "Each user edits a local replica. Changes are diffed, batched and broadcast through message queues, then merged so that all replicas converge to the same document.",
    problem: "Concurrent edits to the same line must resolve identically on every replica, without a central server and without blocking the editor.",
    features: {
      groups: [
        {
          title: "Editing",
          items: [
            "Independent replica per user",
            "Minimal-span line and column diffing",
            "Five-operation batching that preserves pending edits"
          ]
        },
        {
          title: "Communication",
          items: [
            "Peer discovery through POSIX shared memory",
            "Update delivery through message queues",
            "Dedicated listener thread"
          ]
        },
        {
          title: "Concurrency",
          items: [
            "Lock-free ring buffer between threads",
            "Non-blocking local editing"
          ]
        },
        {
          title: "Conflict resolution",
          items: [
            "Column-level overlap detection",
            "Chained-update merging",
            "Last-writer-wins with deterministic user-ID ordering"
          ]
        },
        {
          title: "Validation",
          items: [
            "Multi-client stress tests",
            "Overlapping and chained update scenarios",
            "Replica convergence checks"
          ]
        }
      ]
    },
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
        title: "Minimal-span diffs",
        body: "Replacing whole lines creates unnecessary conflicts. Diffing to the smallest changed span makes most concurrent edits non-overlapping."
      },
      {
        title: "Deterministic conflict resolution",
        body: "Overlapping edits resolve by timestamp, with ties broken by the lower user ID, so each replica reaches the same result independently."
      }
    ],
  },
  {
    slug: "myterm",
    color: "#84cc16",
    tags: ["systems", "c"],
    name: "MyTerm",
    tagline: "A tabbed terminal emulator and shell for Linux, written in C with X11, Cairo and Pango.",
    domain: "Systems · Linux",
    period: "Sep – Oct 2025",
    featured: false,
    stack: ["C", "X11", "Cairo", "Pango", "fork / exec", "pipes"],
    github: `${GH}/MyTerm-Custom-Linux-Terminal-Emulator`,
    metrics: [
      { value: "N-stage", label: "pipelines with N−1 pipes" },
      { value: "UTF-8", label: "multiline input rendered with Pango" },
      { value: "Tabs", label: "each an independent shell" },
    ],
    summary: "MyTerm combines a graphical terminal with its own shell, supporting process execution, redirection, pipelines, job control and parallel command monitoring.",
    problem: "The project covers the full path from keystroke to rendered output: event handling, process creation, file descriptor management and text rendering.",
    flowTitle: "Keystroke to output",
    flow: [
      { label: "X11 event loop" },
      { label: "Input buffer", note: "UTF-8, multiline" },
      { label: "Shell", parts: ["fork + execvp", "dup2 redirection", "pipe() chains"] },
      { label: "Output", note: "rendered with Cairo + Pango" },
    ],
    decisions: [
      {
        title: "Native process management",
        body: "Commands run through fork and execvp, with /bin/sh as a fallback for complex syntax. Redirection uses dup2, and an N-stage pipeline connects its processes with N−1 pipes."
      },
      {
        title: "Parallel command monitoring",
        body: "multiWatch runs several commands concurrently and multiplexes their output with timestamps and command names."
      }
    ],
  },
];

export const featured = projects.filter((p) => p.featured);
export const more = projects.filter((p) => !p.featured);
export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
