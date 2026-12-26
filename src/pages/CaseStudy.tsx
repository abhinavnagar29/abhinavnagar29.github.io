import { useEffect, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import Flow from "../components/Flow";
import ProjectArt from "../components/ProjectArt";
import Reveal from "../components/Reveal";
import { Arrow, ArrowUpRight, GitHub } from "../components/Icons";
import { bySlug, projects } from "../data/projects";
import NotFound from "./NotFound";

function Block({ n, title, color, children }: { n: string; title: string; color: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-10">
      <Reveal>
        <span className="font-mono text-[12px] font-semibold" style={{ color }}>{n}</span>
        <h2 className="display mt-1 text-3xl text-ink">{title}</h2>
      </Reveal>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function CaseStudy() {
  const { slug = "" } = useParams();
  const p = bySlug(slug);

  useEffect(() => {
    if (p) document.title = `${p.name} — Abhinav Nagar`;
  }, [p]);

  if (!p) return <NotFound />;

  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const tint = (pct: number, c = p.color) => `color-mix(in oklab, ${c} ${pct}%, var(--panel))`;
  const strong = `color-mix(in oklab, ${p.color} 72%, var(--ink))`;
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <article className="pb-24">
      {/* Header band in the project's colour */}
      <header className="relative overflow-clip pt-24 md:pt-28" style={{ background: tint(13) }}>
        <div className="dots pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pb-14 md:px-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <Reveal onLoad>
              <Link to="/#work" className="group inline-flex items-center gap-2 rounded-full bg-panel/70 px-3 py-1.5 text-[13px] text-muted backdrop-blur hover:text-ink">
                <Arrow className="h-3.5 w-3.5 rotate-180 transition-transform group-hover:-translate-x-0.5" /> All work
              </Link>
            </Reveal>
            <Reveal onLoad delay={60}>
              <p className="label mt-8" style={{ color: strong }}>{p.domain}</p>
              <h1 className="display mt-3 text-6xl leading-none text-ink md:text-8xl">{p.name}</h1>
            </Reveal>
            <Reveal onLoad delay={120}>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/85 md:text-2xl">{p.tagline}</p>
            </Reveal>
            <Reveal onLoad delay={180} className="mt-8 flex flex-col gap-6">
              <div className="space-y-1 text-[14px] text-muted">
                {p.context && <p>{p.context}</p>}
                {p.period && <p className="font-mono text-[12px]">{p.period}</p>}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                >
                  <GitHub /> Source code
                </a>
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: p.color }}
                  >
                    {p.liveLabel ?? "Live demo"} <ArrowUpRight />
                  </a>
                )}
              </div>
            </Reveal>
          </div>
          <Reveal onLoad delay={150} className="art-live hidden rounded-3xl bg-panel/60 p-4 shadow-sm ring-1 ring-black/5 backdrop-blur lg:block">
            <ProjectArt slug={p.slug} color={p.color} className="w-full" />
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal>
          <dl className="-mt-0 grid gap-3 pt-10 sm:grid-cols-3">
            {p.metrics.map((m) => (
              <div key={m.label} className="card rounded-2xl p-6">
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="display block text-5xl" style={{ color: strong }}>{m.value}</span>
                  <span className="mt-2 block text-[13px] leading-snug text-muted">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="mt-20 space-y-20">
          <Block n={num()} title="Overview" color={p.color}>
            <Reveal>
              <p className="text-[17.5px] leading-relaxed text-ink/90">{p.summary}</p>
              <div className="mt-8 rounded-2xl border-l-4 p-6" style={{ borderColor: p.color, background: tint(8) }}>
                <h3 className="label mb-2" style={{ color: strong }}>Why it was worth building</h3>
                <p className="text-[16px] leading-relaxed text-muted">{p.problem}</p>
              </div>
            </Reveal>
          </Block>

          {p.features && (
            <section>
              <Reveal className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                <div>
                  <span className="font-mono text-[12px] font-semibold" style={{ color: p.color }}>{num()}</span>
                  <h2 className="display mt-1 text-3xl text-ink">What it does</h2>
                </div>
                {p.features.addedLabel && (
                  <p className="flex items-center gap-2 text-[13px] text-muted">
                    <span className="rounded-md px-1.5 py-0.5 font-mono text-[10.5px] font-semibold" style={{ background: tint(18), color: strong }}>
                      {p.features.addedLabel}
                    </span>
                    added in {p.features.addedLabel}
                  </p>
                )}
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {p.features.groups.map((g, i) => (
                  <Reveal key={g.title} delay={i * 40} className="card rounded-2xl p-6">
                    <h3 className="text-[17px] font-semibold text-ink">{g.title}</h3>
                    <ul className="mt-4 space-y-2.5">
                      {[...g.items.map((t) => ({ t, added: false })), ...(g.added ?? []).map((t) => ({ t, added: true }))].map(({ t, added }) => (
                        <li key={t} className="flex gap-2.5 text-[14.5px] leading-snug text-muted">
                          <span className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: p.color }} aria-hidden="true" />
                          <span>
                            {t}
                            {added && (
                              <span
                                className="ml-1.5 inline-block rounded-md px-1.5 py-px align-[1px] font-mono text-[10px] font-semibold"
                                style={{ background: tint(18), color: strong }}
                              >
                                {p.features!.addedLabel}
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          <section>
            <Reveal className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="font-mono text-[12px] font-semibold" style={{ color: p.color }}>{num()}</span>
                <h2 className="display mt-1 text-3xl text-ink">Architecture</h2>
              </div>
              <p className="font-mono text-[12px] text-dim">{p.flowTitle}</p>
            </Reveal>
            <Reveal>
              <Flow nodes={p.flow} color={p.color} />
            </Reveal>
          </section>

          <Block n={num()} title="Decisions & trade-offs" color={p.color}>
            <ol className="grid gap-4">
              {p.decisions.map((d, i) => (
                <Reveal as="li" key={d.title} delay={i * 40} className="card rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-[11px] font-semibold"
                      style={{ background: tint(16), color: strong }}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[17px] font-semibold text-ink">{d.title}</h3>
                      <p className="mt-2 text-[15.5px] leading-relaxed text-muted">{d.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Block>

          {(p.tables?.length || p.findings?.length) && (
            <Block n={num()} title="Results" color={p.color}>
              <div className="space-y-10">
                {p.tables?.map((t) => (
                  <Reveal key={t.caption}>
                    <div className="card overflow-x-auto rounded-2xl">
                      <table className="w-full min-w-[480px] text-left text-[14px]">
                        <caption className="border-b border-line px-5 py-3.5 text-left text-[13.5px] font-medium text-ink">{t.caption}</caption>
                        <thead>
                          <tr style={{ background: tint(10) }}>
                            {t.head.map((h, i) => (
                              <th key={i} scope="col" className="px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="font-mono text-[13px]">
                          {t.rows.map((r, ri) => (
                            <tr key={ri} className="border-t border-line">
                              {r.map((c, ci) => (
                                <td key={ci} className={`px-5 py-3 ${ci === 0 ? "font-semibold text-ink" : "text-muted"}`}>
                                  {c}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {t.source && <p className="mt-2 font-mono text-[11px] text-dim">source: {t.source}</p>}
                  </Reveal>
                ))}
                {p.findings && (
                  <Reveal as="ul" className="space-y-3">
                    {p.findings.map((f) => (
                      <li key={f} className="flex gap-3 text-[15.5px] leading-relaxed text-muted">
                        <span className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full" style={{ background: p.color }} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </Reveal>
                )}
              </div>
            </Block>
          )}

          {p.limits && (
            <Block n={num()} title="Limits, stated plainly" color={p.color}>
              <Reveal as="ul" className="space-y-3">
                {p.limits.map((l) => (
                  <li key={l} className="flex gap-3 rounded-xl border border-dashed border-line-2 px-4 py-3 text-[15px] leading-relaxed text-muted">
                    <span aria-hidden="true">⚠</span>
                    {l}
                  </li>
                ))}
              </Reveal>
            </Block>
          )}

          <Block n={num()} title="Stack" color={p.color}>
            <Reveal as="ul" className="flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full px-3.5 py-1.5 text-[13px] font-medium text-ink" style={{ background: tint(14) }}>
                  {s}
                </li>
              ))}
            </Reveal>
          </Block>
        </div>

        <Reveal className="mt-28">
          <Link
            to={`/work/${next.slug}`}
            className="group grid overflow-hidden rounded-3xl md:grid-cols-[1fr_16rem]"
            style={{ background: tint(14, next.color) }}
          >
            <div className="p-8 md:p-10">
              <p className="label">Next project</p>
              <div className="mt-3 flex items-center gap-5">
                <span className="display text-5xl text-ink md:text-6xl">{next.name}</span>
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-transform group-hover:translate-x-1"
                  style={{ background: next.color }}
                >
                  <Arrow />
                </span>
              </div>
              <p className="mt-3 max-w-xl text-[15px] text-muted">{next.tagline}</p>
            </div>
            <div className="hidden items-center p-4 md:flex">
              <ProjectArt slug={next.slug} color={next.color} className="w-full" />
            </div>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}
