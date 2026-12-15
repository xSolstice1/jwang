import { experiences, profile, projects } from "@/data/portfolio";

const stats = [
  { value: "75%", label: "faster queries on Snowflake", bg: "bg-mint" },
  { value: "80%", label: "less manual ETL", bg: "bg-sky" },
];

export default function Hero() {
  const now = experiences[0];
  const solo = projects.filter((p) => !p.featured).length;
  const all = [...stats, { value: String(solo), label: "side projects shipped solo", bg: "bg-lilac" }];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-16 sm:pt-36 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <a href="#experience" className="chip !gap-2 !px-3 !py-1 !text-sm shadow-[2px_2px_0_var(--color-ink)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full border border-ink bg-mint" />
            </span>
            currently: {now.role.toLowerCase()} @ {now.company.replace(" Inc.", "")}
          </a>
          <h1 className="mt-6 text-5xl leading-[1.02] font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Hi, I&apos;m Jin Wei <span className="inline-block origin-[70%_70%] wiggle">👋</span>
          </h1>
          <p className="mt-5 max-w-xl text-2xl leading-snug font-medium text-balance sm:text-[1.7rem]">
            I make <span className="marker">data useful for AI</span> by day, and{" "}
            <span className="marker" style={{ "--mk": "var(--color-mint)" } as React.CSSProperties}>games</span> by night.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            Knowledge graphs, retrieval pipelines and cloud data platforms at work; Rust, WebAssembly and far too many side projects at home. Based in {profile.location}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn bg-sun">See what I&apos;ve built →</a>
            <a href="#fun" className="btn bg-paper">Play my games 🎮</a>
          </div>
          <dl className="mt-12 flex flex-wrap gap-3">
            {all.map((s, i) => (
              <div key={s.value} className={`card card-hover ${s.bg} px-4 py-3`} style={{ "--tilt": i % 2 ? "1deg" : "-1deg" } as React.CSSProperties}>
                <dt className="font-display text-2xl font-extrabold">{s.value}</dt>
                <dd className="text-xs font-medium">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/jwang/art/hero.webp"
            alt="A clay desk world: a little knowledge graph of colourful balls, database discs, a game controller and a rubber duck"
            width={1024}
            height={1024}
            fetchPriority="high"
            className="bob relative aspect-square w-full rounded-[32px] border-2 border-ink object-cover shadow-[8px_8px_0_var(--color-ink)]"
          />
          <p className="hand absolute -bottom-9 left-6 rotate-[-4deg] text-2xl text-muted">↑ my desk, roughly</p>
        </div>
      </div>
    </section>
  );
}
