import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import Terminal from "../components/Terminal";
import ProjectArt from "../components/ProjectArt";
import Reveal from "../components/Reveal";
import SectionHead from "../components/SectionHead";
import { Arrow, ArrowUpRight, Download, GitHub } from "../components/Icons";
import { bySlug, featured, more, type Project } from "../data/projects";
import { certifications, coursework, education, experience, otherExperience, principles, profile, skills } from "../data/profile";

const tint = (c: string, pct = 14) => `color-mix(in oklab, ${c} ${pct}%, var(--panel))`;

const facts = [
  { slug: "flexql", value: "1.85M", unit: "rows/s", label: "insert throughput in FlexQL, my C++ SQL engine" },
  { slug: "omnistream", value: "17×", unit: "faster", label: "p50 vector search after moving OmniStream to HNSW" },
  { slug: "lazy-planner", value: "80", unit: "tests", label: "guarding every calendar write in Lazy Planner" },
  { slug: "indiclens", value: "4,869", unit: "items", label: "from 31 sources in the Nov 2026 build of IndicLens, my thesis" },
];

const skillColors = ["#f59e0b", "#14b8a6", "#8b5cf6", "#3b82f6", "#f43f5e", "#d946ef", "#0ea5e9", "#84cc16"];

export default function Home() {
  useEffect(() => {
    document.title = "Abhinav Nagar | Software Engineer, IIT Kharagpur";
  }, []);

  return (
    <>
      <Hero />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Work />
        <Approach />
        <Skills />
        <Experience />
        <Contact />
      </div>
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-clip pt-28 md:pt-36" aria-labelledby="hero-title">
      {/* soft colour fields */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="dots absolute inset-0" />
        <div className="float-slow absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-[#ffb86b] opacity-25 blur-[110px] dark:opacity-15" />
        <div className="float-slow absolute right-[-120px] top-24 h-[460px] w-[460px] rounded-full bg-[#a78bfa] opacity-25 blur-[120px] [animation-delay:-3s] dark:opacity-15" />
        <div className="float-slow absolute bottom-[-160px] left-1/3 h-[380px] w-[380px] rounded-full bg-[#5eead4] opacity-20 blur-[120px] [animation-delay:-6s] dark:opacity-10" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-12">
        <div>
          <Reveal onLoad>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/80 py-1 pl-2 pr-3 text-[12px] text-muted shadow-sm backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-50 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22c55e]" />
              </span>
              {profile.available}
            </p>
          </Reveal>

          <Reveal onLoad delay={80}>
            <h1 id="hero-title" className="display mt-7 text-[2.9rem] leading-[0.98] text-ink sm:text-[3.6rem] lg:text-[4.1rem]">
              Hi, I'm <br />Abhinav Nagar.
              <span className="mt-3 block text-[0.54em] leading-[1.12] text-muted">
                I build{" "}
                <span className="mark text-ink" style={{ ["--c" as string]: "#f59e0b", animationDelay: "0.7s" }}>databases</span>,{" "}
                <span className="mark text-ink" style={{ ["--c" as string]: "#8b5cf6", animationDelay: "0.95s" }}>backends</span> and{" "}
                <span className="mark text-ink" style={{ ["--c" as string]: "#10b981", animationDelay: "1.2s" }}>ML systems</span>
                <span className="italic-serif text-[1.08em] text-ink"> from the layer underneath.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal onLoad delay={180}>
            <p className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-muted">
              M.Tech CSE at <span className="font-medium text-ink">IIT Kharagpur</span>, graduating 2027. I like the parts of a project
              that have to be right: a write-ahead log that survives a crash, an agent that can't double-book your calendar, a one-time link that opens exactly once.
            </p>
          </Reveal>

          <Reveal onLoad delay={260} className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              to="/#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-bg shadow-[0_10px_24px_-12px_#16140f] transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white"
            >
              See the work <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-line-2 bg-panel px-5 py-3 text-sm text-ink transition-all hover:-translate-y-0.5 hover:border-ink"
            >
              Résumé <Download />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-ink"
            >
              <GitHub /> GitHub
            </a>
            <a
              href="/flexql/"
              className="inline-flex items-center gap-2 px-2 py-3 text-sm text-muted transition-colors hover:text-ink"
            >
              <span className="font-mono text-[#c2410c] dark:text-[#ffb224]" aria-hidden="true">❯_</span> Try FlexQL
            </a>
          </Reveal>
        </div>

        <Reveal onLoad delay={220}>
          <Terminal autoplay height="h-[330px] sm:h-[446px]" />
        </Reveal>
      </div>

      <div className="relative mx-auto mt-20 max-w-6xl px-5 md:mt-24 md:px-8">
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {facts.map((f, i) => {
            const p = bySlug(f.slug)!;
            return (
              <Reveal as="li" key={f.slug} delay={i * 70}>
                <Link
                  to={`/work/${f.slug}`}
                  className="group relative block h-full overflow-hidden rounded-2xl border p-5 transition-all hover:-translate-y-1 md:p-6"
                  style={{ background: tint(p.color, 13), borderColor: tint(p.color, 30) }}
                >
                  <p className="flex items-baseline gap-1.5">
                    <span className="display text-4xl md:text-5xl" style={{ color: `color-mix(in oklab, ${p.color} 70%, var(--ink))` }}>
                      {f.value}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{f.unit}</span>
                  </p>
                  <p className="mt-2 text-[13px] leading-snug text-muted group-hover:text-ink">{f.label}</p>
                  <ArrowUpRight className="absolute right-4 top-4 h-4 w-4 text-dim opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="pt-28 md:pt-36" aria-label="Selected work">
      <SectionHead
        index="01"
        title="Selected work"
        color="#ff5a36"
        kicker="Seven projects across AI agents, databases, backends, networking and research. Each opens into a full case study."
      />
      <ol className="space-y-6 md:space-y-8">
        {featured.map((p, i) => (
          <FeatureCard key={p.slug} p={p} i={i} />
        ))}
      </ol>

      <Reveal className="mb-6 mt-20 flex items-baseline justify-between">
        <h3 className="display text-2xl text-ink md:text-3xl">More projects</h3>
        <button
          onClick={() => window.dispatchEvent(new Event("open-terminal"))}
          className="font-mono text-[12px] text-muted hover:text-ink"
        >
          or query them all in the terminal ❯_
        </button>
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2">
        {more.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 60}>
            <Link to={`/work/${p.slug}`} className="card group flex h-full overflow-hidden rounded-2xl transition-all hover:-translate-y-1">
              <div className="flex min-w-0 flex-1 flex-col p-6">
                <span className="label" style={{ color: `color-mix(in oklab, ${p.color} 75%, var(--ink))` }}>{p.domain}</span>
                <h4 className="display mt-3 text-2xl text-ink">{p.name}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">{p.tagline}</p>
                <p className="mt-auto pt-5 font-mono text-[12px] text-ink/80">
                  <span className="font-semibold" style={{ color: `color-mix(in oklab, ${p.color} 75%, var(--ink))` }}>{p.metrics[0].value}</span> {p.metrics[0].label}
                </p>
              </div>
              <div className="hidden w-40 shrink-0 items-center md:flex" style={{ background: tint(p.color, 14) }}>
                <ProjectArt slug={p.slug} color={p.color} className="w-full" />
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function FeatureCard({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  const strong = `color-mix(in oklab, ${p.color} 72%, var(--ink))`;
  return (
    <Reveal as="li">
      <Link
        to={`/work/${p.slug}`}
        className="card group grid overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_#3a2a1055] md:grid-cols-[1.15fr_1fr]"
        aria-label={`${p.name}: ${p.tagline}`}
      >
        <div className={`flex flex-col p-7 md:p-10 ${flip ? "md:order-2" : ""}`}>
          <div className="flex items-center gap-3">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-white"
              style={{ background: p.color }}
            >
              {i + 1}
            </span>
            <span className="label" style={{ color: strong }}>{p.domain}</span>
          </div>
          <h3 className="display mt-5 text-4xl text-ink md:text-5xl">{p.name}</h3>
          <p className="mt-3 max-w-lg text-[16px] leading-relaxed text-muted">{p.tagline}</p>

          <dl className="mt-7 grid grid-cols-3 gap-3">
            {p.metrics.map((m) => (
              <div key={m.label} className="rounded-xl p-3" style={{ background: tint(p.color, 10) }}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="display block text-xl md:text-2xl" style={{ color: strong }}>{m.value}</span>
                  <span className="mt-1 block text-[11.5px] leading-snug text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <ul className="flex flex-wrap gap-1.5">
              {p.stack.slice(0, 4).map((s) => (
                <li key={s} className="rounded-full border border-line px-2.5 py-0.5 text-[12px] text-muted">{s}</li>
              ))}
            </ul>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: strong }}>
              Case study <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>

        <div
          className={`relative flex min-h-[220px] items-center justify-center overflow-hidden p-6 ${flip ? "md:order-1" : ""}`}
          style={{ background: tint(p.color, 16) } as CSSProperties}
        >
          <ProjectArt slug={p.slug} color={p.color} className="w-full max-w-[420px] transition-transform duration-500 group-hover:scale-[1.04]" />
          <span className="absolute bottom-4 left-5 font-mono text-[10.5px] text-muted">
            {p.flow.slice(0, 3).map((n) => n.label).join("  →  ")}
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function Approach() {
  const colors = ["#f59e0b", "#10b981", "#8b5cf6"];
  return (
    <section id="approach" className="pt-28 md:pt-36" aria-label="How I work">
      <SectionHead index="02" title="How I work" color="#10b981" kicker="Three habits that show up in every repository, with the projects that prove them." />
      <div className="grid gap-4 md:grid-cols-3">
        {principles.map((pr, i) => (
          <Reveal key={pr.title} delay={i * 90} className="card relative overflow-hidden rounded-2xl p-7">
            <span className="absolute inset-x-0 top-0 h-1" style={{ background: colors[i] }} />
            <span
              className="display flex h-11 w-11 items-center justify-center rounded-xl text-xl text-white"
              style={{ background: colors[i] }}
            >
              {i + 1}
            </span>
            <h3 className="display mt-5 text-xl text-ink">{pr.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{pr.body}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="pt-28 md:pt-36" aria-label="Skills">
      <SectionHead index="03" title="Toolbox" color="#8b5cf6" kicker="Only what I've used in a project and can talk through in an interview, with where I used it." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={(i % 4) * 50} className="card flex flex-col rounded-2xl p-5">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: skillColors[i] }} />
              <h3 className="text-[13px] font-semibold text-ink">{s.group}</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {s.items.map((it) => (
                <li
                  key={it}
                  className="rounded-lg px-2 py-1 text-[12.5px] text-ink"
                  style={{ background: tint(skillColors[i], 12) }}
                >
                  {it}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-4 font-mono text-[10.5px] leading-snug text-dim">↳ {s.evidence}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="pt-28 md:pt-36" aria-label="Experience and education">
      <SectionHead index="04" title="Experience & education" color="#0ea5e9" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="card rounded-3xl p-7 md:p-9">
          <h3 className="label mb-6">Experience</h3>
          <ol className="relative space-y-8 border-l-2 border-dashed border-line pl-7">
            {experience.map((e, i) => (
              <li key={e.title} className="relative">
                <span className="absolute -left-[37px] top-1 h-4 w-4 rounded-full border-4 border-panel" style={{ background: i === 0 ? "#f43f5e" : "#0ea5e9" }} />
                <p className="font-mono text-[12px] text-dim">{e.when}</p>
                <h4 className="display mt-1 text-xl text-ink">{e.title}</h4>
                <p className="text-[14px] text-muted">{e.org}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{e.body}</p>
                {e.link && (
                  <Link to={e.link} className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#e11d48] dark:text-[#fb7185]">
                    <span className="link-u">Read the IndicLens case study</span> <Arrow className="h-3.5 w-3.5" />
                  </Link>
                )}
              </li>
            ))}
          </ol>

          <h3 className="label mb-1 mt-9">Also</h3>
          <ul className="divide-y divide-line">
            {otherExperience.map((e) => (
              <li key={e.title} className="py-3.5">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h4 className="text-[14.5px] font-medium text-ink">{e.title}</h4>
                  <p className="shrink-0 font-mono text-[11.5px] text-dim">
                    {e.when}
                    {e.starts && new Date() < new Date(e.starts) && " · upcoming"}
                  </p>
                </div>
                <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">
                  {[e.org, e.note].filter(Boolean).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={80} className="card rounded-3xl p-7 md:p-9">
          <h3 className="label mb-6">Education</h3>
          <div className="space-y-4">
            {education.map((e, i) => (
              <div key={e.degree} className="rounded-2xl p-5" style={{ background: tint(i === 0 ? "#0ea5e9" : "#f59e0b", 10) }}>
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-mono text-[12px] text-dim">{e.when}</p>
                  <p className="rounded-full bg-panel px-2.5 py-0.5 font-mono text-[11.5px] text-ink">{e.score}</p>
                </div>
                <h4 className="display mt-2 text-lg text-ink">{e.school}</h4>
                <p className="text-[14px] text-muted">{e.degree}</p>
              </div>
            ))}
          </div>
          <h4 className="label mb-3 mt-8">Coursework</h4>
          <ul className="flex flex-wrap gap-1.5">
            {coursework.map((c) => (
              <li key={c} className="rounded-full border border-line px-2.5 py-1 text-[12.5px] text-muted">{c}</li>
            ))}
          </ul>
          <h4 className="label mb-3 mt-8">Certifications</h4>
          <ul className="space-y-3">
            {certifications.map((c) => (
              <li key={c.file} className="text-[14px] leading-snug">
                <p className="text-ink">{c.title}</p>
                <p className="mt-0.5 text-[13px] text-muted">
                  {c.issuer} · {c.when} ·{" "}
                  <a
                    href={c.file}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View certificate: ${c.title}`}
                    className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-ink underline decoration-line-2 underline-offset-4 transition-colors hover:text-accent"
                  >
                    View certificate <ArrowUpRight className="h-3 w-3" />
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const channels = [
    { label: "GitHub", href: profile.github, text: "github.com/abhinavnagar29", color: "#8b5cf6" },
    ...(profile.linkedin
      ? [{ label: "LinkedIn", href: profile.linkedin, text: profile.linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, ""), color: "#3b82f6" }]
      : []),
    { label: "Résumé", href: profile.resume, text: "One page, PDF", color: "#10b981", download: true },
  ];

  return (
    <section id="contact" className="py-28 md:py-36" aria-label="Contact">
      <Reveal>
        <div className="relative overflow-clip rounded-[2rem] bg-term p-8 text-[#f2eee7] md:p-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#ff5a36] opacity-40 blur-[90px]" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-[#8b5cf6] opacity-40 blur-[90px]" aria-hidden="true" />
          <div className="relative">
            <p className="font-mono text-[12px] text-[#82aaff]">❯ contact --now</p>
            <h2 className="display mt-5 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
              Let's build something <span className="italic-serif text-[#ffcb6b]">that holds up.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#bdb7c9]">
              I'm looking for software engineering and ML engineering roles starting 2027, and I'm happy to go as deep into any
              project here as you like.
            </p>
            <p className="mt-3 text-[14px] text-[#bdb7c9]">Based in {profile.location}.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}`}
                className="display break-all text-[1.12rem] text-white underline decoration-[#ff5a36] decoration-2 underline-offset-[6px] transition-colors hover:text-[#ffcb6b] sm:text-3xl md:text-4xl"
              >
                {profile.email}
              </a>
              <button
                onClick={copy}
                className="self-start rounded-full bg-white/10 px-3.5 py-1.5 font-mono text-[11px] text-[#e8e4f0] transition-colors hover:bg-white/20 sm:self-center"
                aria-live="polite"
              >
                {copied ? "✓ copied" : "copy"}
              </button>
            </div>
            <ul className={`mt-10 grid gap-3 ${channels.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...("download" in c ? { download: true } : { target: "_blank", rel: "noreferrer" })}
                    className="group flex items-center justify-between rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10 transition-all hover:-translate-y-0.5 hover:bg-white/[0.1]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                      <span>
                        <span className="block font-mono text-[10.5px] uppercase tracking-wider text-[#8a8699]">{c.label}</span>
                        <span className="mt-0.5 block break-all text-[14px] text-white">{c.text}</span>
                      </span>
                    </span>
                    {"download" in c ? <Download className="h-4 w-4 text-[#8a8699] group-hover:text-white" /> : <ArrowUpRight className="h-4 w-4 text-[#8a8699] group-hover:text-white" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
