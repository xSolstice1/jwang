import { experiences, profile, projects } from "@/data/portfolio";

const stats = [
  { value: "75%", label: "faster queries on Snowflake", tone: "mint" },
  { value: "80%", label: "less manual ETL", tone: "sky" },
];
const tones = ["sun", "mint", "sky", "lilac"];

export default function Hero() {
  const now = experiences[0];
  const featured = projects.filter((p) => p.featured);
  const solo = projects.filter((p) => !p.featured).length;
  const all = [...stats, { value: String(solo), label: "products shipped solo", tone: "lilac" }];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-16 sm:pt-36 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <a href="#experience" className="chip max-w-full !gap-2 !px-3 !py-1 !text-xs sm:!text-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
            </span>
            currently: {now.role.toLowerCase()} @ {now.company.replace(" Inc.", "")}
          </a>
          <h1 className="mt-6 text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Hi, I&apos;m Jin Wei <span className="inline-block origin-[70%_70%] wiggle">👋</span>
          </h1>
          <p className="mt-5 max-w-xl text-2xl leading-snug font-medium text-balance sm:text-[1.7rem]">
            I build the <span className="marker">data and retrieval layers</span> that make{" "}
            <span className="marker" style={{ "--mk": "var(--color-mint)" } as React.CSSProperties}>AI useful</span>.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            Knowledge graphs, RAG pipelines, LLM tooling and cloud data platforms, built to run in production. Based in {profile.location}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn bg-sun">See my work →</a>
            <a href="#contact" className="btn bg-paper">Get in touch</a>
          </div>
          <dl className="mt-12 flex flex-wrap gap-3">
            {all.map((s, i) => (
              <div key={s.value} className="card card-hover px-4 py-3" style={{ "--tilt": i % 2 ? "1deg" : "-1deg", "--sh": `var(--color-${s.tone})` } as React.CSSProperties}>
                <dt className="font-display text-2xl font-extrabold" style={{ color: `var(--color-${s.tone})` }}>{s.value}</dt>
                <dd className="text-xs font-medium text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="card relative overflow-hidden" style={{ boxShadow: "8px 8px 0 var(--color-lilac)" }}>
          <div className="flex items-center gap-2 border-b border-edge px-5 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-coral" />
            <span className="h-2.5 w-2.5 rounded-full bg-sun" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint" />
            <span className="ml-3 font-mono text-xs text-faint">~/systems</span>
          </div>
          <ul className="p-2">
            {featured.map((p, i) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  className="sys-row flex items-start gap-4 rounded-xl px-4 py-4"
                  style={{ "--tone": `var(--color-${tones[i % tones.length]})` } as React.CSSProperties}
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full" style={{ background: `var(--color-${tones[i % tones.length]})`, boxShadow: `0 0 10px var(--color-${tones[i % tones.length]})` }} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="truncate font-semibold">{p.title}</span>
                      <span className="sys-arrow text-faint transition">→</span>
                    </span>
                    <span className="mt-1 block truncate font-mono text-[11px] text-faint">
                      {p.pipeline.map((n) => n.label).join("  ›  ")}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
