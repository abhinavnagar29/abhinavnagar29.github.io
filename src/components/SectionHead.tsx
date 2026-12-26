import Reveal from "./Reveal";

export default function SectionHead({
  index,
  title,
  kicker,
  color = "#ff5a36",
}: {
  index: string;
  title: string;
  kicker?: string;
  color?: string;
}) {
  return (
    <Reveal className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        <span
          className="inline-flex items-center gap-2 rounded-full px-2.5 py-1 font-mono text-[11px] font-medium"
          style={{ background: `color-mix(in oklab, ${color} 14%, var(--panel))`, color: `color-mix(in oklab, ${color} 75%, var(--ink))` }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
          {index}
        </span>
        <h2 className="display mt-4 text-4xl text-ink md:text-[3.4rem] md:leading-none">{title}</h2>
      </div>
      {kicker && <p className="max-w-md text-[14.5px] leading-relaxed text-muted md:text-right">{kicker}</p>}
    </Reveal>
  );
}
