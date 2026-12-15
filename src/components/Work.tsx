import { projects, type Project } from "@/data/portfolio";
import Diagram from "./Diagram";
import Flow from "./Flow";
import Section from "./Section";

const accents = ["bg-sun", "bg-mint", "bg-sky", "bg-lilac", "bg-coral"];
const tones = ["sun", "mint", "sky", "lilac", "coral"];

export function Chips({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <span key={t} className="chip">{t}</span>
      ))}
      {max && items.length > max && <span className="chip !bg-ink/5">+{items.length - max}</span>}
    </div>
  );
}

function Shots({ p }: { p: Project }) {
  if (!p.screenshots?.length) return null;
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {p.screenshots.map((src, i) => (
        <a key={src} href={src} target="_blank" rel="noreferrer" className="card-hover overflow-hidden rounded-xl border border-edge" style={{ "--tilt": i % 2 ? "1.5deg" : "-1.5deg" } as React.CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" className="aspect-video w-full object-cover" />
        </a>
      ))}
    </div>
  );
}

/** "How it's built": architecture and screenshots, folded away until asked for. */
export function Details({ p, label = "How it's built", flow = true }: { p: Project; label?: string; flow?: boolean }) {
  return (
    <details className="mt-6 border-t border-dashed border-edge pt-5">
      <summary className="inline-flex items-center gap-2 text-sm font-semibold transition hover:text-coral">
        {label}
        <svg className="chev h-4 w-4 transition" viewBox="0 0 20 20" fill="currentColor" aria-hidden><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
      </summary>
      <p className="mt-4 text-sm leading-relaxed text-muted">{p.architecture}</p>
      {flow && (
        <div className="mt-5">
          <Flow nodes={p.pipeline} />
        </div>
      )}
      <Shots p={p} />
    </details>
  );
}

export function Featured({ p, i }: { p: Project; i: number }) {
  const flip = i % 2 === 1;
  // Side projects have the real thing to show; work systems show their pipeline.
  const shot = p.lead ? p.screenshots?.[0] : undefined;
  return (
    <article id={p.id} className="reveal card scroll-mt-28 overflow-hidden" style={{ boxShadow: `6px 6px 0 var(--color-${tones[i % tones.length]})` }}>
      <div className={`grid lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className={`grid place-items-center border-b border-edge bg-bg/60 p-7 sm:p-10 lg:border-b-0 ${flip ? "lg:border-l" : "lg:border-r"}`}>
          {shot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={shot} alt={`${p.title} panel`} loading="lazy" className="w-full rounded-xl border border-edge shadow-[8px_8px_0_#000]" />
          ) : (
            <div className="w-full max-w-sm">
              <p className="mb-4 font-mono text-[11px] tracking-wider text-faint uppercase">pipeline</p>
              <Diagram nodes={p.pipeline} tone={tones[i % tones.length]} />
            </div>
          )}
        </div>
        <div className="p-7 sm:p-10">
          <span className={`chip ${accents[i % accents.length]}`}>{p.company}</span>
          <h3 className="mt-3 text-3xl font-extrabold tracking-tight">{p.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{p.problem}</p>
          <ul className="mt-5 space-y-2">
            {p.impact.slice(0, 3).map((x) => (
              <li key={x} className="flex gap-2.5 text-sm leading-relaxed">
                <span aria-hidden style={{ color: `var(--color-${tones[i % tones.length]})` }}>✦</span>
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Chips items={p.techStack} />
          </div>
          <Details p={p} flow={!!shot} label="The details" />
        </div>
      </div>
    </article>
  );
}

export function Small({ p, i }: { p: Project; i: number }) {
  const thumb = p.screenshots?.[0];
  return (
    <article className="reveal card card-hover flex flex-col overflow-hidden" style={{ "--tilt": i % 2 ? "0.8deg" : "-0.8deg", "--sh": `var(--color-${tones[(i + 2) % tones.length]})` } as React.CSSProperties}>
      {thumb && (
        <div className="overflow-hidden border-b border-edge">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover object-top" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <span className={`chip self-start ${accents[(i + 2) % accents.length]}`}>{p.company}</span>
        <h3 className="mt-2.5 text-xl font-bold tracking-tight">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{p.problem}</p>
        <div className="mt-4">
          <Chips items={p.techStack} max={4} />
        </div>
        <div className="mt-auto">
          <Details p={p} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  return (
    <Section
      id="work"
      eyebrow="selected work"
      title={<>AI and data systems <span className="marker">in production</span>.</>}
      lede="A GraphRAG service behind an AI assistant, batch pipelines moved to the cloud, and a governed data platform for investment analytics."
    >
      <div className="space-y-10">
        {featured.map((p, i) => (
          <Featured key={p.id} p={p} i={i} />
        ))}
      </div>
    </Section>
  );
}
