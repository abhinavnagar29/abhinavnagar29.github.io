export const profile = {
  name: "Abhinav Nagar",
  role: "Software Engineer",
  school: "M.Tech CSE, IIT Kharagpur",
  location: "Indore, Madhya Pradesh, India",
  email: "abhinavnagar2907@gmail.com",
  github: "https://github.com/abhinavnagar29",
  linkedin: "https://www.linkedin.com/in/abhinav-nagar-4426a7200",
  resume: "/Abhinav_Nagar_Resume.pdf",
  available: "Available for SDE and ML roles from 2027",
};

export const principles = [
  {
    title: "Understand the layer below",
    body:
      "Abstractions are easier to trust once their internals are understood. FlexQL implements its own storage and logging, Kaven its own sandbox and inference engine, and OmniStream its own retrieval model.",
  },
  {
    title: "Design for failure",
    body:
      "Failure paths are specified up front, then tested. Crash recovery in FlexQL, consumer reclaim in OmniStream and explicit action states in Lazy Planner each have automated coverage.",
  },
  {
    title: "Report what the evidence supports",
    body:
      "Results are published with baselines, confidence intervals and known limitations. Where a simpler method wins, as BM25 did over hybrid search in Kaven, the simpler method ships.",
  },
];

export const skills: { group: string; items: string[]; evidence: string }[] = [
  {
    group: "Languages",
    items: ["C++", "C", "Python", "JavaScript", "SQL"],
    evidence: "C++ in FlexQL and SyncText, C in MyTerm, Python across ML and research",
  },
  {
    group: "Systems",
    items: ["Socket programming", "Multithreading", "POSIX IPC", "Lock-free structures", "CRDTs", "Linux", "Sandboxing"],
    evidence: "FlexQL · SyncText · MyTerm · Kaven",
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "pgvector · HNSW", "Redis", "SQLite", "Indexing", "Query processing", "WAL & recovery"],
    evidence: "FlexQL · OmniStream · LinkVault · Lazy Planner",
  },
  {
    group: "Web & backend",
    items: ["React", "Node.js", "Express", "FastAPI", "Flask", "REST", "JWT · OAuth", "Redis Streams"],
    evidence: "OmniStream · LinkVault · Lazy Planner · SimNet",
  },
  {
    group: "Machine learning",
    items: ["PyTorch", "Hugging Face Transformers", "scikit-learn", "LightGBM", "Two-tower retrieval", "Calibration"],
    evidence: "NewsGauge · DermaSense · OmniStream",
  },
  {
    group: "LLM engineering",
    items: ["Agent loops", "vLLM", "llama.cpp", "LangGraph", "LLM evaluation", "LLM-as-judge", "RAG", "Paired bootstrap"],
    evidence: "Kaven · IndicLens · Lazy Planner · LinkVault",
  },
  {
    group: "Networking",
    items: ["TCP / UDS", "NDN", "SDN", "Routing", "Caching"],
    evidence: "SimNet · FlexQL",
  },
  {
    group: "Tooling",
    items: ["Git", "GitHub Actions", "Docker", "pytest", "Jest", "SLURM", "CMake", "Postman", "Visual Studio", "Google Colab"],
    evidence: "CI in LinkVault, Lazy Planner and OmniStream; SLURM for IndicLens",
  },
];

export const experience = [
  {
    when: "May 2026 – present",
    title: "Thesis researcher",
    org: "IIT Kharagpur · Advisor: Prof. Ritesh Sarkhel",
    body:
      "Designing and building IndicLens, a benchmark for the cultural alignment of LLMs in Indian contexts: 4,869 items across nine dimensions, distributed vLLM inference on SLURM, LLM-based judging, bias measurement and statistical analysis.",
    link: "/work/indiclens",
  },
];

// Shown as compact lines under the main entry. `starts` adds an "upcoming" tag until that date.
export const otherExperience: { when: string; title: string; org: string; note?: string; starts?: string }[] = [
  {
    when: "Jan – May 2027",
    title: "Teaching Assistant, Agentic AI",
    org: "IIT Kharagpur",
    starts: "2027-01-01",
  },
  {
    when: "Aug – Nov 2026",
    title: "Teaching Assistant, Programming & Data Structures Lab (CS19003)",
    org: "IIT Kharagpur",
    note: "Mentored 100+ students in programming, debugging and core data structures.",
  },
  {
    when: "Jul 2022 – Jan 2023",
    title: "Technical Content Writer",
    org: "CoinGabbar",
    note: "Freelance. Authored technical articles on blockchain, Web3 and cryptocurrencies.",
  },
];

export const education = [
  {
    when: "2025 – 2027",
    degree: "M.Tech, Computer Science and Engineering",
    school: "Indian Institute of Technology Kharagpur",
    score: "CGPA 7.98 / 10",
  },
  {
    when: "2020 – 2024",
    degree: "B.Tech, Computer Science and Engineering",
    school: "Acropolis Institute of Technology and Research, Indore",
    score: "CGPA 7.73 / 10",
  },
];

export const coursework = [
  "Natural Language Processing",
  "Machine Learning",
  "Algorithm Design & Analysis",
  "Data Structures",
  "Operating Systems",
  "DBMS",
  "Computer Networks",
  "Internet Architecture & Protocols",
  "High Performance Computer Architecture",
  "Artificial Intelligence",
  "Foundations of Computing Science",
];

export const certifications = [
  {
    title: "Foundational Level in Programming and Data Science",
    issuer: "IIT Madras",
    when: "May 2023",
    file: "/certificates/iit-madras-foundational-level.pdf",
  },
  {
    title: "AI A-Z 2026: Agentic AI, Gen AI, Prompt Engineering and RL",
    issuer: "Udemy",
    when: "Sep 2026",
    file: "/certificates/udemy-ai-a-z-2026.pdf",
  },
];
