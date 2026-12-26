import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { projects, type Project } from "../data/projects";
import { profile, skills } from "../data/profile";
import { getTheme, setTheme } from "../theme";

/* Terminal palette (the terminal is always dark, whatever the site theme) */
const C = {
  text: "#e8e4f0",
  dim: "#7f7b8f",
  prompt: "#82aaff",
  kw: "#c792ea",
  str: "#c3e88d",
  num: "#f78c6c",
  ok: "#c3e88d",
  err: "#ff7a90",
  warn: "#ffcb6b",
};

const INTRO = "SELECT name, area, evidence FROM projects ORDER BY depth DESC;";

const evidence: Record<string, string> = {
  flexql: "1.85M rows/s insert",
  omnistream: "17x faster p50 search",
  "lazy-planner": "80 tests, 21 evals",
  indiclens: "35+ datasets, 20+ langs",
  simnet: "86% fewer upstream sends",
  linkvault: "self-destructing links",
  newsgauge: "81.1% F1, 3 seeds",
  dermasense: "90.4% top-3 accuracy",
  synctext: "lock-free CRDT sync",
  myterm: "pipes, tabs, job control",
};

const COLUMNS: Record<string, { w: string; get: (p: Project) => string }> = {
  name: { w: "7.2rem", get: (p) => p.name },
  area: { w: "6.2rem", get: (p) => p.domain.split(" · ")[0] },
  evidence: { w: "1fr", get: (p) => evidence[p.slug] ?? "" },
  tags: { w: "1fr", get: (p) => p.tags.join(",") },
  period: { w: "8rem", get: (p) => p.period ?? "" },
  stack: { w: "1fr", get: (p) => p.stack.slice(0, 4).join(", ") },
};

const SUGGESTIONS = ["help", "ls", "SELECT * FROM projects WHERE tag = 'ml';", "open flexql", "whoami", "sudo hire abhinav"];

const KEYWORDS = /\b(select|from|where|order|by|desc|asc|like|limit)\b/gi;

function Sql({ text }: { text: string }) {
  // Split into strings, keywords and the rest for simple highlighting.
  const parts = text.split(/('[^']*'?)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("'") ? (
          <span key={i} style={{ color: C.str }}>{part}</span>
        ) : (
          <span key={i}>
            {part.split(KEYWORDS).map((w, j) =>
              /^(select|from|where|order|by|desc|asc|like|limit)$/i.test(w) ? (
                <span key={j} style={{ color: C.kw }}>{w}</span>
              ) : /^\d+$/.test(w.trim()) ? (
                <span key={j} style={{ color: C.num }}>{w}</span>
              ) : (
                <span key={j}>{w}</span>
              ),
            )}
          </span>
        ),
      )}
    </>
  );
}

function findProject(q: string) {
  const s = q.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s) return undefined;
  return (
    projects.find((p) => p.slug.replace(/-/g, "") === s || p.name.toLowerCase().replace(/[^a-z0-9]/g, "") === s) ??
    projects.find((p) => p.slug.replace(/-/g, "").startsWith(s) || p.name.toLowerCase().replace(/\s/g, "").startsWith(s))
  );
}

type Line = { id: number; node: ReactNode };

export default function Terminal({
  autoplay = false,
  autoFocus = false,
  onNavigate,
  height = "h-[330px]",
  title = "abhinav@iitkgp: ~/projects",
}: {
  autoplay?: boolean;
  autoFocus?: boolean;
  onNavigate?: () => void;
  height?: string;
  title?: string;
}) {
  const navigate = useNavigate();
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [lines, setLines] = useState<Line[]>([]);
  const [typed, setTyped] = useState(autoplay && !reduced ? 0 : -1);
  const [input, setInput] = useState("");
  const [hist, setHist] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);
  const idRef = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = useRef(false);

  const push = useCallback((...nodes: ReactNode[]) => {
    setLines((ls) => [...ls, ...nodes.map((node) => ({ id: ++idRef.current, node }))]);
  }, []);

  const go = useCallback(
    (slug: string) => {
      onNavigate?.();
      navigate(`/work/${slug}`);
    },
    [navigate, onNavigate],
  );

  const table = useCallback(
    (cols: string[], rows: Project[]) => (
      <div className="my-1.5">
        <div className="grid gap-3 border-b pb-1" style={{ gridTemplateColumns: cols.map((c) => COLUMNS[c].w).join(" "), color: C.dim, borderColor: "#2c2b36" }}>
          {cols.map((c) => (
            <span key={c} className="truncate">{c}</span>
          ))}
        </div>
        {rows.map((p, i) => (
          <button
            key={p.slug}
            onClick={() => go(p.slug)}
            className="row-in -mx-1.5 grid w-[calc(100%+0.75rem)] cursor-pointer gap-3 rounded px-1.5 py-[3px] text-left transition-colors hover:bg-white/[0.06]"
            style={{ gridTemplateColumns: cols.map((c) => COLUMNS[c].w).join(" "), animationDelay: `${i * 55}ms` }}
            aria-label={`Open ${p.name} case study`}
          >
            {cols.map((c, ci) => (
              <span key={c} className="flex min-w-0 items-center gap-1.5 truncate" style={{ color: ci === 0 ? C.text : C.dim }}>
                {ci === 0 && <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} />}
                <span className="truncate">{COLUMNS[c].get(p)}</span>
              </span>
            ))}
          </button>
        ))}
        <p className="mt-1" style={{ color: C.dim }}>
          ({rows.length} {rows.length === 1 ? "row" : "rows"}) <span style={{ color: rows.length ? C.ok : C.warn }}>{rows.length ? "OK" : "no match"}</span>
          {rows.length > 0 && <span> · click a row to open it</span>}
        </p>
      </div>
    ),
    [go],
  );

  const sql = useCallback(
    (cmd: string): ReactNode => {
      const m = cmd.match(
        /^select\s+(.+?)\s+from\s+(\w+)(?:\s+where\s+(\w+)\s*(=|like)\s*'([^']*)')?(?:\s+order\s+by\s+(\w+)(?:\s+(asc|desc))?)?(?:\s+limit\s+(\d+))?\s*;?\s*$/i,
      );
      if (!m) {
        return (
          <span style={{ color: C.err }}>
            syntax error. Try: <span style={{ color: C.text }}>SELECT name, tags FROM projects WHERE tag = 'systems';</span>
          </span>
        );
      }
      const [, colStr, table_, wField, op, wVal, oField, oDir, limit] = m;
      if (table_.toLowerCase() !== "projects") {
        return <span style={{ color: C.err }}>ERROR: relation "{table_}" does not exist. The only table is projects.</span>;
      }
      const cols = colStr.trim() === "*" ? ["name", "area", "evidence"] : colStr.split(",").map((c) => c.trim().toLowerCase());
      const bad = cols.find((c) => !COLUMNS[c]);
      if (bad) {
        return (
          <span style={{ color: C.err }}>
            ERROR: column "{bad}" does not exist. Columns: {Object.keys(COLUMNS).join(", ")}
          </span>
        );
      }
      let rows = [...projects];
      if (wField) {
        const f = wField.toLowerCase();
        const v = wVal.toLowerCase();
        const like = op.toLowerCase() === "like";
        const re = like ? new RegExp("^" + v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*") + "$") : null;
        const match = (s: string) => (re ? re.test(s.toLowerCase()) : s.toLowerCase() === v);
        rows = rows.filter((p) => {
          if (f === "tag" || f === "tags") return p.tags.some(match);
          if (f === "name") return match(p.name);
          if (f === "area") return match(p.domain.split(" · ")[0]) || p.domain.toLowerCase().split(" · ").some(match);
          if (f === "stack") return p.stack.some(match);
          return false;
        });
        if (!["tag", "tags", "name", "area", "stack"].includes(f)) {
          return <span style={{ color: C.err }}>ERROR: can filter on tag, name, area or stack.</span>;
        }
      }
      if (oField && oField.toLowerCase() === "name") {
        rows.sort((a, b) => a.name.localeCompare(b.name));
        if (oDir?.toLowerCase() === "desc") rows.reverse();
      } else if (oField && oField.toLowerCase() === "depth" && oDir?.toLowerCase() === "asc") {
        rows.reverse();
      }
      if (limit) rows = rows.slice(0, Number(limit));
      return table(cols, rows);
    },
    [table],
  );

  const run = useCallback(
    (raw: string) => {
      const cmd = raw.trim();
      const isSql = /^select\b/i.test(cmd);
      push(
        <p>
          <span style={{ color: C.prompt }}>❯</span> <span style={{ color: C.text }}>{isSql ? <Sql text={cmd} /> : cmd}</span>
        </p>,
      );
      if (!cmd) return;
      if (cmd) setHist((h) => [...h.filter((x) => x !== cmd), cmd]);
      const lower = cmd.toLowerCase().replace(/\s+/g, " ");

      if (lower === "clear" || lower === "cls") {
        setLines([]);
        return;
      }
      if (lower === "help" || lower === "?") {
        const cmds: [string, string][] = [
          ["ls", "list every project"],
          ["open <name>", "open a case study, e.g. open omnistream"],
          ["SELECT ... FROM projects", "query projects: WHERE tag = 'ml', name LIKE '%net%', LIMIT 3"],
          ["whoami", "a short introduction"],
          ["skills", "what I work with"],
          ["contact", "how to reach me"],
          ["resume", "download my résumé"],
          ["theme light|dark", "switch the site theme"],
          ["clear", "clear the screen"],
        ];
        push(
          <div className="my-1 grid gap-x-4 gap-y-0.5 sm:grid-cols-[10.5rem_1fr]">
            {cmds.map(([c, d]) => (
              <div key={c} className="contents">
                <span style={{ color: C.warn }}>{c}</span>
                <span className="mb-1 sm:mb-0" style={{ color: C.dim }}>{d}</span>
              </div>
            ))}
          </div>,
        );
        return;
      }
      if (lower === "ls" || lower === "ls projects" || lower === "ls -la" || lower === "projects") {
        push(
          <div className="my-1 flex flex-wrap gap-x-4 gap-y-1">
            {projects.map((p) => (
              <button key={p.slug} onClick={() => go(p.slug)} className="cursor-pointer hover:underline" style={{ color: p.color }}>
                {p.slug}/
              </button>
            ))}
          </div>,
        );
        return;
      }
      const open = lower.match(/^(?:open|cd|cat|vim|code)\s+(.+)$/);
      if (open && !["skills", "skills.md"].includes(open[1])) {
        const p = findProject(open[1]);
        if (p) {
          push(<p style={{ color: C.ok }}>opening {p.name}…</p>);
          setTimeout(() => go(p.slug), 280);
        } else {
          push(<p style={{ color: C.err }}>no such project: {open[1]}. Type ls to see them all.</p>);
        }
        return;
      }
      if (lower === "whoami") {
        push(
          <div className="my-1 space-y-0.5">
            <p style={{ color: C.text }}>Abhinav Nagar · M.Tech CSE, IIT Kharagpur (2027)</p>
            <p style={{ color: C.dim }}>Software engineer: databases, backend systems, applied ML.</p>
            <p style={{ color: C.dim }}>Thesis: IndicLens, cultural alignment of LLMs.</p>
          </div>,
        );
        return;
      }
      if (lower === "skills" || lower === "cat skills" || lower === "cat skills.md") {
        push(
          <div className="my-1 space-y-0.5">
            {skills.map((s) => (
              <p key={s.group}>
                <span style={{ color: C.warn }}>{s.group.toLowerCase().padEnd(17, " ")}</span>
                <span style={{ color: C.dim }}>{s.items.join(" · ")}</span>
              </p>
            ))}
          </div>,
        );
        return;
      }
      if (lower === "contact" || lower === "email" || lower === "mail") {
        push(
          <div className="my-1 space-y-0.5">
            <p>
              <span style={{ color: C.dim }}>email </span>
              <a className="underline" style={{ color: C.str }} href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
            <p>
              <span style={{ color: C.dim }}>phone </span>
              <a className="underline" style={{ color: C.str }} href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </p>
            <p>
              <span style={{ color: C.dim }}>location </span>
              {profile.location}
            </p>
            <p>
              <span style={{ color: C.dim }}>github </span>
              <a className="underline" style={{ color: C.str }} href={profile.github} target="_blank" rel="noreferrer">github.com/abhinavnagar29</a>
            </p>
            {profile.linkedin && (
              <p>
                <span style={{ color: C.dim }}>linkedin </span>
                <a className="underline" style={{ color: C.str }} href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin}</a>
              </p>
            )}
          </div>,
        );
        return;
      }
      if (lower === "resume" || lower === "cv" || lower === "wget resume.pdf") {
        const a = document.createElement("a");
        a.href = profile.resume;
        a.download = "";
        a.click();
        push(<p style={{ color: C.ok }}>downloading Abhinav_Nagar_Resume.pdf…</p>);
        return;
      }
      if (lower.startsWith("sudo hire")) {
        push(
          <div className="my-1 space-y-0.5">
            <p style={{ color: C.warn }}>[sudo] permission granted.</p>
            <p style={{ color: C.text }}>
              Great choice. Start here: <a className="underline" style={{ color: C.str }} href={`mailto:${profile.email}`}>{profile.email}</a>
            </p>
          </div>,
        );
        return;
      }
      const th = lower.match(/^theme(?:\s+(light|dark))?$/);
      if (th) {
        const next = (th[1] as "light" | "dark") ?? (getTheme() === "dark" ? "light" : "dark");
        setTheme(next);
        push(<p style={{ color: C.ok }}>theme set to {next}</p>);
        return;
      }
      if (isSql) {
        push(sql(cmd));
        return;
      }
      if (lower === "exit" || lower === "quit" || lower === ".quit") {
        push(<p style={{ color: C.dim }}>there's no escape, but you can press Esc.</p>);
        onNavigate?.();
        return;
      }
      if (lower.startsWith("rm ")) {
        push(<p style={{ color: C.err }}>rm: refusing to delete a portfolio. Nice try.</p>);
        return;
      }
      push(
        <p style={{ color: C.err }}>
          command not found: {cmd.split(" ")[0]} <span style={{ color: C.dim }}>· type help</span>
        </p>,
      );
    },
    [push, go, sql, onNavigate],
  );

  // Autoplay: type the intro query, then run it.
  useEffect(() => {
    if (typed < 0) {
      if (!started.current) {
        started.current = true;
        if (autoplay) run(INTRO);
        else push(<p style={{ color: C.dim }}>Type <span style={{ color: C.warn }}>help</span> to see what this terminal can do.</p>);
      }
      return;
    }
    if (typed < INTRO.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 900 : 70 + Math.random() * 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTyped(-1), 450);
    return () => clearTimeout(t);
  }, [typed, autoplay, run, push]);

  // Keep the newest output in view (scroll the terminal only, never the page).
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typed]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      run(input);
      setInput("");
      setHIdx(-1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!hist.length) return;
      const i = hIdx < 0 ? hist.length - 1 : Math.max(0, hIdx - 1);
      setHIdx(i);
      setInput(hist[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIdx < 0) return;
      const i = hIdx + 1;
      if (i >= hist.length) {
        setHIdx(-1);
        setInput("");
      } else {
        setHIdx(i);
        setInput(hist[i]);
      }
    } else if (e.key === "Tab") {
      const m = input.match(/^(open|cd)\s+(\S*)$/i);
      if (m) {
        e.preventDefault();
        const p = projects.find((x) => x.slug.startsWith(m[2].toLowerCase()));
        if (p) setInput(`${m[1]} ${p.slug}`);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  const typing = typed >= 0;

  return (
    <div className="flex flex-col">
      <div className="overflow-hidden rounded-2xl border border-black/20 bg-term shadow-[0_30px_70px_-30px_#1b123399] ring-1 ring-white/5">
        <div className="flex items-center justify-between border-b border-term-line bg-term-2 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="truncate pl-3 font-mono text-[11px]" style={{ color: C.dim }}>{title}</span>
        </div>

        <div
          ref={bodyRef}
          className={`${height} overflow-y-auto px-4 pb-3 pt-3 font-mono text-[12px] leading-[1.65] md:text-[12.5px] [scrollbar-color:#3a3946_transparent] [scrollbar-width:thin]`}
          style={{ color: C.text }}
          onClick={() => {
            if (typing) return setTyped(-1); // skip the intro
            if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
          }}
          aria-live="polite"
        >
          {lines.map((l) => (
            <div key={l.id}>{l.node}</div>
          ))}

          {typing ? (
            <p>
              <span style={{ color: C.prompt }}>❯</span>{" "}
              <span className="caret">
                <Sql text={INTRO.slice(0, typed)} />
              </span>
            </p>
          ) : (
            <label className="flex items-center gap-2">
              <span style={{ color: C.prompt }} aria-hidden="true">❯</span>
              <span className="sr-only">Terminal command</span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKey}
                spellCheck={false}
                autoComplete="off"
                autoCapitalize="off"
                placeholder="type help, or try ls"
                className="min-w-0 flex-1 bg-transparent caret-[#ffcb6b] outline-none placeholder:text-[#55526a]"
                style={{ color: C.text }}
              />
            </label>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Suggested commands">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            disabled={typing}
            onClick={() => {
              run(s);
              inputRef.current?.focus({ preventScroll: true });
            }}
            className="rounded-full border border-line bg-panel px-2.5 py-1 font-mono text-[11px] text-muted transition-all hover:-translate-y-0.5 hover:border-ink hover:text-ink disabled:opacity-40"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
