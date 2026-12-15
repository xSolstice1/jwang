import { experiences, profile } from "@/data/portfolio";

const stats = [
  { value: "75%", label: "faster data retrieval on Snowflake" },
  { value: "80%", label: "less manual ETL handling" },
  { value: "99.9%", label: "platform uptime kept" },
];

export default function Hero() {
  const now = experiences[0];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="aurora" />
      <div className="grid-fade" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pt-32 pb-20 sm:pt-40 lg:grid-cols-[1.1fr_1fr] lg:pb-28">
        <div>
          <a href="#experience" className="chip !text-ink/80 transition hover:border-accent/40">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-3/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-3" />
            </span>
            {now.role} at {now.company.replace(" Inc.", "")}
          </a>
          <h1 className="mt-6 text-[2.75rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.1rem]">
            I build the <span className="text-gradient">data systems</span> that AI runs on.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            {profile.name}, data engineer in {profile.location}. Knowledge graphs, retrieval pipelines and cloud data platforms, built to hold up in production.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#work" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition hover:opacity-85">
              See the work
            </a>
            <a href={`mailto:${profile.email}`} className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-ink/30 hover:bg-white/5">
              {profile.email}
            </a>
          </div>
          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line pt-8">
            {stats.map((s) => (
              <div key={s.value}>
                <dt className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -inset-10 rounded-full bg-accent/20 blur-3xl" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/jwang/art/hero.webp"
            alt="A luminous glass knowledge graph: nodes of light joined by fine threads"
            width={1024}
            height={1024}
            fetchPriority="high"
            className="drift relative aspect-square w-full rounded-[28px] border border-line object-cover shadow-2xl shadow-black/60"
          />
        </div>
      </div>
    </section>
  );
}
