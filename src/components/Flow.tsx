import type { FlowNode } from "../data/projects";

export default function Flow({ nodes, color }: { nodes: FlowNode[]; color: string }) {
  const tint = (p: number) => `color-mix(in oklab, ${color} ${p}%, var(--panel))`;
  return (
    <ol className="flex flex-col items-stretch lg:flex-row lg:items-stretch">
      {nodes.map((n, i) => (
        <li key={n.label} className="flex flex-col items-stretch lg:flex-1 lg:flex-row">
          <div
            className="relative flex flex-1 flex-col rounded-2xl border bg-panel p-4 transition-transform hover:-translate-y-1"
            style={{ borderColor: tint(30) }}
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[10px] font-semibold text-white"
              style={{ background: color, opacity: 0.55 + (0.45 * (i + 1)) / nodes.length }}
            >
              {i + 1}
            </span>
            <span className="mt-2.5 text-[14px] font-semibold leading-snug text-ink">{n.label}</span>
            {n.note && <span className="mt-1 text-[12px] leading-snug text-muted">{n.note}</span>}
            {n.parts && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {n.parts.map((p) => (
                  <li key={p} className="rounded-md px-1.5 py-0.5 font-mono text-[10.5px] leading-tight text-ink/80" style={{ background: tint(12) }}>
                    {p}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {i < nodes.length - 1 && (
            <span aria-hidden="true" className="flex items-center justify-center py-1.5 lg:px-1 lg:py-0" style={{ color }}>
              <svg className="h-4 w-4 rotate-90 lg:rotate-0" viewBox="0 0 16 16" fill="none">
                <path d="M2 8h11M9.5 4.5L13 8l-3.5 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
