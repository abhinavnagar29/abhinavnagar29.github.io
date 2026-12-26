export const profile = {
  name: "Abhinav Nagar",
  role: "Software Engineer",
  school: "M.Tech CSE, IIT Kharagpur",
  location: "Indore, Madhya Pradesh, India",
  email: "abhinavnagar2907@gmail.com",
  phone: "+91 99078 40483",
  github: "https://github.com/abhinavnagar29",
  linkedin: "https://www.linkedin.com/in/abhinav-nagar-4426a7200",
  resume: "/Abhinav_Nagar_Resume.pdf",
  available: "Open to SDE and ML engineering roles, 2027",
};

export const principles = [
  {
    title: "Go one layer down",
    body:
      "I'd rather write the storage layout, the gradient or the fork/exec myself once than treat it as a black box forever. FlexQL, the hand-written two-tower model in OmniStream and MyTerm all started from that.",
  },
  {
    title: "Make failure a state, not an accident",
    body:
      "A calendar write that is PENDING, EXECUTING, EXECUTED or FAILED. A worker crash that XAUTOCLAIM recovers. A model that rolls itself back when nDCG drops. I like systems where the bad path is designed, not discovered.",
  },
  {
    title: "Measure, then say only what holds",
    body:
      "If two models are within one standard deviation, they are tied. If a metric is inflated by easy negatives, it gets a caveat. I'd rather publish a smaller number I can defend in an interview.",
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
    items: ["Socket programming", "Multithreading", "POSIX IPC", "Lock-free structures", "CRDTs", "Linux"],
    evidence: "FlexQL · SyncText · MyTerm",
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "pgvector · HNSW", "Redis", "SQLite", "Indexing", "WAL & recovery"],
    evidence: "FlexQL · OmniStream · LinkVault · Lazy Planner",
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "FastAPI", "Flask", "REST", "JWT · OAuth", "Redis Streams"],
    evidence: "OmniStream · LinkVault · Lazy Planner · SimNet",
  },
  {
    group: "Machine learning",
    items: ["PyTorch", "Transformers", "scikit-learn", "LightGBM", "Two-tower retrieval", "Calibration"],
    evidence: "NewsGauge · DermaSense · OmniStream",
  },
  {
    group: "LLM engineering",
    items: ["vLLM", "LangGraph", "LLM evaluation", "LLM-as-judge", "Bootstrap · IRT"],
    evidence: "IndicLens · Lazy Planner",
  },
  {
    group: "Networking",
    items: ["TCP / UDS", "NDN", "SDN", "Routing", "Caching"],
    evidence: "SimNet · FlexQL",
  },
  {
    group: "Tooling",
    items: ["Git", "GitHub Actions", "Docker", "pytest", "Jest", "SLURM", "CMake"],
    evidence: "CI in Lazy Planner and OmniStream; SLURM for IndicLens",
  },
];

export const experience = [
  {
    when: "May 2026 – present",
    title: "Thesis researcher",
    org: "IIT Kharagpur · Advisor: Prof. Ritesh Sarkhel",
    body:
      "Building IndicLens, a benchmark and statistical evaluation pipeline for cultural alignment of LLMs in Indian contexts: dataset curation, multi-GPU inference on vLLM, and robustness analysis of the benchmark itself.",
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
    title: "Teaching Assistant, Programming & Data Structures Lab",
    org: "IIT Kharagpur",
    note: "Guided 100+ students in coding, debugging and core data structures.",
  },
  {
    when: "Jul 2022 – Jan 2023",
    title: "Technical Content Writer",
    org: "CoinGabbar",
    note: "Wrote blogs and curated content on blockchain and cryptocurrencies.",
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
  "Operating Systems",
  "DBMS",
  "Computer Networks",
  "Internet Architecture & Protocols",
  "High Performance Computer Architecture",
  "Artificial Intelligence",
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
