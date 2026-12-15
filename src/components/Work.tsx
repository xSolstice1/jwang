import { projects, type Project } from "@/data/portfolio";
import Flow from "./Flow";
import Section from "./Section";

function Chips({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items;
  return (
    <div className="flex flex-wrap gap-1.5">
      {shown.map((t) => (
        <span key={t} className="chip">{t}</span>
      ))}
      {max && items.length > max && <span className="chip">+{items.length - max}</span>}
    </div>
  );
}

function Shots({ p }: { p: Project }) {
  if (!p.screenshots?.length) return null;
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
      {p.screenshots.map((src, i) => (
        <a key={src} href={src} target="_blank" rel="noreferrer" className="overflow-hidden rounded-xl border border-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" className="aspect-video w-full object-cover transition duration-500 hover:scale-[1.03]" />
        </a>
      ))}
    </div>
  );
}

/** "How it's built": the architecture, impact and screenshots, folded away until asked for. */
function Details({ p }: { p: Project }) {
  return (
    <details className="group mt-6 border-t border-line pt-5">
      <summary className="flex items-center gap-2 text-sm font-medium text-ink/90 transition hover:text-accent">
        How it&apos;s built
        <svg className="chev h-4 w-4 transition" viewBox="0 0 20 20" fill="currentColor" aria-hidden><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
      </summary>
      <p className="mt-4 text-sm leading-relaxed text-muted">{p.architecture}</p>
      <div className="mt-5">
        <Flow nodes={p.pipeline} />
      </div>
      <Shots p={p} />
    </details>
  );
}

function Featured({ p, flip }: { p: Project; flip: boolean }) {
  return (
    <article className="reveal card overflow-hidden">
      <div className={`grid lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative min-h-64 overflow-hidden border-line lg:min-h-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover ?? p.screenshots?.[0]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
        </div>
        <div className="p-7 sm:p-10">
          <p className="font-mono text-xs tracking-wider text-faint uppercase">{p.company}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{p.title}</h3>
          <p className="mt-4 leading-relaxed text-muted">{p.problem}</p>
          <ul className="mt-5 space-y-2.5">
            {p.impact.slice(0, 3).map((x) => (
              <li key={x} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                {x}
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Chips items={p.techStack} />
          </div>
          <Details p={p} />
        </div>
      </div>
    </article>
  );
}

function Small({ p }: { p: Project }) {
  const thumb = p.screenshots?.[0] ?? p.cover;
  return (
    <article className="reveal card card-hover flex flex-col overflow-hidden">
      {thumb && (
        <div className="overflow-hidden border-b border-line">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumb} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] tracking-wider text-faint uppercase">{p.company}</p>
        <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{p.title}</h3>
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
  const rest = projects.filter((p) => !p.featured);
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Retrieval, pipelines and platforms, in production."
      lede="The systems I've built at work, and the AI tools I build for myself. Open any one to see how it fits together."
    >
      <div className="space-y-8">
        {featured.map((p, i) => (
          <Featured key={p.id} p={p} flip={i % 2 === 1} />
        ))}
      </div>
      <div className="reveal mt-24 max-w-2xl">
        <p className="eyebrow">Also built</p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight">Games, tools and side projects.</h3>
        <p className="mt-3 text-muted">Shipped end to end on my own: engines, multiplayer, economies and release pipelines.</p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Small key={p.id} p={p} />
        ))}
      </div>
    </Section>
  );
}
