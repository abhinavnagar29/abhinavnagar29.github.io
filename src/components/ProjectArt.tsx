/**
 * A small generative "signature" for each project, drawn from what the project does.
 * Animations are paused until the parent `.group` is hovered (or `.art-live` is set).
 */

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const mono = "JetBrains Mono Variable, monospace";

function FlexQL({ c }: { c: string }) {
  const r = rng(7);
  const rows = Array.from({ length: 7 }, (_, y) => Array.from({ length: 6 }, (_, x) => ({ x, y, w: 30 + r() * 22, o: 0.25 + r() * 0.6 })));
  return (
    <>
      {rows.flat().map((b) => (
        <rect key={`${b.x}-${b.y}`} x={46 + b.x * 52} y={34 + b.y * 22} width={b.w} height={12} rx={3} fill={c} opacity={b.o} />
      ))}
      <rect className="art-sweep" style={{ ["--sweep" as string]: "132px" }} x={36} y={30} width={328} height={20} rx={5} fill="none" stroke={c} strokeWidth={2} />
      <text x={46} y={214} fontFamily={mono} fontSize={10} fill={c} opacity={0.9}>WAL</text>
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} className="art-hop" style={{ animationDelay: `${i * 0.12}s` }} x={78 + i * 17} y={204} width={12} height={12} rx={2} fill={c} />
      ))}
    </>
  );
}

function OmniStream({ c }: { c: string }) {
  const r = rng(11);
  const centers = [
    [110, 90],
    [290, 80],
    [120, 190],
    [280, 185],
  ];
  const pts = centers.flatMap(([cx, cy], k) =>
    Array.from({ length: 13 }, () => ({ x: cx + (r() - 0.5) * 90, y: cy + (r() - 0.5) * 60, k })),
  );
  const q = { x: 205, y: 135 };
  const near = [...pts].sort((a, b) => Math.hypot(a.x - q.x, a.y - q.y) - Math.hypot(b.x - q.x, b.y - q.y)).slice(0, 6);
  return (
    <>
      {near.map((p, i) => (
        <line key={i} x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke={c} strokeWidth={1.4} strokeDasharray="3 4" opacity={0.8} />
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={near.includes(p) ? 6 : 4} fill={c} opacity={near.includes(p) ? 0.95 : 0.22 + p.k * 0.1} />
      ))}
      <circle className="art-pulse" cx={q.x} cy={q.y} r={16} fill={c} opacity={0.25} />
      <circle cx={q.x} cy={q.y} r={8} fill={c} />
      <text x={q.x + 14} y={q.y - 12} fontFamily={mono} fontSize={10} fill={c}>query</text>
    </>
  );
}

function LazyPlanner({ c }: { c: string }) {
  const states = [
    { id: "PENDING", x: 70, y: 130 },
    { id: "EXECUTING", x: 200, y: 92 },
    { id: "EXECUTED", x: 330, y: 70 },
    { id: "FAILED", x: 330, y: 132 },
    { id: "REJECTED", x: 200, y: 200 },
  ];
  const edges: [number, number][] = [
    [0, 1],
    [1, 2],
    [1, 3],
    [0, 4],
  ];
  return (
    <>
      <defs>
        <marker id="lp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0L10 5L0 10z" fill={c} />
        </marker>
      </defs>
      {edges.map(([a, b]) => (
        <line key={`${a}${b}`} x1={states[a].x} y1={states[a].y} x2={states[b].x - (states[b].x > states[a].x ? 30 : 0)} y2={states[b].y - (states[b].y > states[a].y && states[b].x === states[a].x ? 12 : 0)} stroke={c} strokeWidth={1.6} markerEnd="url(#lp-arrow)" opacity={0.75} />
      ))}
      {states.map((s, i) => (
        <g key={s.id}>
          <circle className={i === 2 ? "art-pulse" : ""} cx={s.x} cy={s.y} r={i === 2 ? 11 : 8} fill={c} opacity={i === 2 ? 1 : i === 3 || i === 4 ? 0.45 : 0.8} />
          <text x={s.x} y={s.y + 26} textAnchor="middle" fontFamily={mono} fontSize={9.5} fill={c}>{s.id}</text>
        </g>
      ))}
      <text x={70} y={60} fontFamily={mono} fontSize={10} fill={c} opacity={0.8}>confirm? [y/n]</text>
    </>
  );
}

function IndicLens({ c }: { c: string }) {
  const glyphs = "अ க অ ਕ ಕ ക ગ ଅ త म ব ங ಅ ઘ ਜ ড ம ష ന ക ह ಳ ଗ ண".split(" ");
  const r = rng(5);
  return (
    <>
      {glyphs.map((g, i) => {
        const x = 52 + (i % 8) * 42;
        const y = 70 + Math.floor(i / 8) * 64;
        const hot = [2, 9, 13, 20].includes(i);
        return (
          <text
            key={i}
            className={hot ? "art-hop" : ""}
            style={{ animationDelay: `${(i % 5) * 0.4}s` }}
            x={x}
            y={y}
            textAnchor="middle"
            fontSize={30}
            fill={c}
            opacity={hot ? 1 : 0.18 + r() * 0.35}
          >
            {g}
          </text>
        );
      })}
    </>
  );
}

function SimNet({ c }: { c: string }) {
  const n = [
    [50, 130],
    [120, 60],
    [130, 200],
    [210, 120],
    [280, 50],
    [290, 200],
    [350, 120],
    [200, 225],
    [215, 35],
  ];
  const e: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
    [3, 5],
    [4, 6],
    [5, 6],
    [2, 7],
    [7, 5],
    [1, 8],
    [8, 4],
  ];
  const path = [0, 1, 3, 4, 6];
  const onPath = (a: number, b: number) => path.some((p, i) => i < path.length - 1 && ((p === a && path[i + 1] === b) || (p === b && path[i + 1] === a)));
  return (
    <>
      {e.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={c} strokeWidth={onPath(a, b) ? 3 : 1.3} opacity={onPath(a, b) ? 0.95 : 0.3} />
      ))}
      {n.map(([x, y], i) => (
        <circle key={i} className={path.includes(i) ? "art-hop" : ""} style={{ animationDelay: `${path.indexOf(i) * 0.35}s` }} cx={x} cy={y} r={path.includes(i) ? 9 : 6} fill={c} opacity={path.includes(i) ? 1 : 0.4} />
      ))}
      <text x={50} y={110} textAnchor="middle" fontFamily={mono} fontSize={9.5} fill={c}>consumer</text>
      <text x={350} y={100} textAnchor="middle" fontFamily={mono} fontSize={9.5} fill={c}>producer</text>
    </>
  );
}

function LinkVault({ c }: { c: string }) {
  const R = 62;
  const circ = 2 * Math.PI * R;
  return (
    <>
      <circle cx={200} cy={128} r={R} fill="none" stroke={c} strokeWidth={10} opacity={0.18} />
      <circle
        cx={200}
        cy={128}
        r={R}
        fill="none"
        stroke={c}
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray={`${circ * 0.68} ${circ}`}
        transform="rotate(-90 200 128)"
      />
      <text x={200} y={124} textAnchor="middle" fontFamily={mono} fontSize={22} fontWeight={700} fill={c}>09:59</text>
      <text x={200} y={146} textAnchor="middle" fontFamily={mono} fontSize={9.5} fill={c} opacity={0.8}>until expiry</text>
      <rect x={60} y={214} width={280} height={26} rx={13} fill={c} opacity={0.16} />
      <text x={200} y={231} textAnchor="middle" fontFamily={mono} fontSize={11} fill={c}>linkvault/v/aZ3kP9qL2x</text>
      <g className="art-pulse">
        <rect x={318} y={52} width={30} height={24} rx={5} fill={c} />
        <path d="M324 52v-6a9 9 0 0118 0v6" fill="none" stroke={c} strokeWidth={4} />
      </g>
      <text x={52} y={68} fontFamily={mono} fontSize={10} fill={c} opacity={0.85}>views: 1 / 1</text>
    </>
  );
}

function NewsGauge({ c }: { c: string }) {
  const bars = [
    ["TF-IDF", 0.703],
    ["scratch BERT", 0.702],
    ["BERT-base", 0.799],
    ["DistilBERT", 0.811],
  ] as const;
  return (
    <>
      {bars.map(([label, v], i) => {
        const w = ((v - 0.6) / 0.25) * 230;
        return (
          <g key={label}>
            <text x={40} y={70 + i * 44} fontFamily={mono} fontSize={10} fill={c}>{label}</text>
            <rect x={40} y={78 + i * 44} width={230} height={12} rx={6} fill={c} opacity={0.15} />
            <rect className={i === 3 ? "art-pulse" : ""} x={40} y={78 + i * 44} width={w} height={12} rx={6} fill={c} opacity={i === 3 ? 1 : 0.55} />
            <text x={280 + 8} y={89 + i * 44} fontFamily={mono} fontSize={11} fontWeight={i === 3 ? 700 : 400} fill={c}>{v.toFixed(3)}</text>
          </g>
        );
      })}
      <text x={40} y={44} fontFamily={mono} fontSize={9.5} fill={c} opacity={0.75}>F1 · same split</text>
    </>
  );
}

function DermaSense({ c }: { c: string }) {
  const r = rng(3);
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => {
        const x = 70 + (i % 11) * 26;
        const y = 92 + Math.floor(i / 11) * 52;
        const top = [4, 7, 15].includes(i);
        return <circle key={i} className={top ? "art-pulse" : ""} cx={x} cy={y} r={top ? 10 : 5 + r() * 4} fill={c} opacity={top ? 1 : 0.28 + r() * 0.3} />;
      })}
      <text x={70} y={60} fontFamily={mono} fontSize={10} fill={c} opacity={0.85}>22 classes · top-3</text>
      <rect x={70} y={196} width={260} height={10} rx={5} fill={c} opacity={0.15} />
      <rect x={70} y={196} width={260 * 0.9036} height={10} rx={5} fill={c} />
      <text x={70} y={226} fontFamily={mono} fontSize={10} fill={c}>90.36% top-3 accuracy</text>
    </>
  );
}

function SyncText({ c }: { c: string }) {
  const reps = [60, 130, 200];
  return (
    <>
      {reps.map((y, i) => (
        <g key={y}>
          <text x={34} y={y + 4} fontFamily={mono} fontSize={9.5} fill={c}>user_{i + 1}</text>
          {Array.from({ length: 5 }, (_, k) => (
            <rect key={k} x={90 + k * 26} y={y - 7} width={20} height={14} rx={3} fill={c} opacity={k === i + 1 ? 1 : 0.3} />
          ))}
          <path d={`M222 ${y} C 270 ${y}, 270 130, 300 130`} fill="none" stroke={c} strokeWidth={1.6} opacity={0.7} />
        </g>
      ))}
      <rect className="art-pulse" x={300} y={112} width={70} height={36} rx={8} fill={c} />
      <text x={335} y={134} textAnchor="middle" fontFamily={mono} fontSize={10} fontWeight={700} fill="#fff">merged</text>
    </>
  );
}

function MyTerm({ c }: { c: string }) {
  const lines = ["$ ls | grep .c | wc -l", "9", "$ sort < in.txt > out.txt", '$ multiWatch ["date", "uptime"]'];
  return (
    <>
      <rect x={40} y={36} width={320} height={190} rx={12} fill={c} opacity={0.12} />
      <rect x={40} y={36} width={110} height={24} rx={8} fill={c} opacity={0.35} />
      <rect x={154} y={36} width={80} height={24} rx={8} fill={c} opacity={0.15} />
      <text x={56} y={52} fontFamily={mono} fontSize={9.5} fill={c}>tab 1</text>
      <text x={168} y={52} fontFamily={mono} fontSize={9.5} fill={c} opacity={0.7}>tab 2</text>
      {lines.map((l, i) => (
        <text key={i} x={58} y={92 + i * 30} fontFamily={mono} fontSize={12} fill={c} opacity={l.startsWith("$") ? 1 : 0.6}>{l}</text>
      ))}
      <rect className="art-hop" x={58} y={196} width={9} height={15} fill={c} />
    </>
  );
}

function Kaven({ c }: { c: string }) {
  // The agent loop, running inside the sandbox's stacked walls.
  const steps = [
    { t: "think", a: -90 },
    { t: "act", a: 0 },
    { t: "test", a: 90 },
    { t: "record", a: 180 },
  ];
  const at = (a: number, r: number) => [200 + r * 1.35 * Math.cos((a * Math.PI) / 180), 130 + r * Math.sin((a * Math.PI) / 180)];
  return (
    <>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={34 + i * 13} y={18 + i * 11} width={332 - i * 26} height={224 - i * 22} rx={20 - i * 4} fill="none" stroke={c} strokeWidth={1.5} strokeDasharray={i === 1 ? "5 5" : undefined} opacity={0.22 + i * 0.16} />
      ))}
      <ellipse cx={200} cy={130} rx={56 * 1.35} ry={56} fill="none" stroke={c} strokeWidth={2} strokeDasharray="4 6" opacity={0.6} />
      {steps.map((s) => {
        const [x, y] = at(s.a, 56);
        return (
          <g key={s.t}>
            <rect x={x - 29} y={y - 12} width={58} height={24} rx={12} fill={c} />
            <text x={x} y={y + 4} textAnchor="middle" fontFamily={mono} fontSize={10.5} fontWeight={700} fill="#fff">{s.t}</text>
          </g>
        );
      })}
      <text className="art-pulse" x={200} y={127} textAnchor="middle" fontFamily={mono} fontSize={17} fontWeight={700} fill={c}>83%</text>
      <text x={200} y={142} textAnchor="middle" fontFamily={mono} fontSize={9} fill={c} opacity={0.85}>was 53%</text>
    </>
  );
}

const ARTS: Record<string, (p: { c: string }) => React.ReactElement> = {
  kaven: Kaven,
  flexql: FlexQL,
  omnistream: OmniStream,
  "lazy-planner": LazyPlanner,
  indiclens: IndicLens,
  simnet: SimNet,
  linkvault: LinkVault,
  newsgauge: NewsGauge,
  dermasense: DermaSense,
  synctext: SyncText,
  myterm: MyTerm,
};

export default function ProjectArt({ slug, color, className = "" }: { slug: string; color: string; className?: string }) {
  const Art = ARTS[slug];
  if (!Art) return null;
  return (
    <svg viewBox="0 0 400 260" className={className} role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <Art c={color} />
    </svg>
  );
}
