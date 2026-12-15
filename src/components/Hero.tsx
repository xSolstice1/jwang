import { experiences, profile, projects } from "@/data/portfolio";

const stats = [
  { value: "75%", label: "faster queries on Snowflake", tone: "mint" },
  { value: "80%", label: "less manual ETL", tone: "sky" },
];

export default function Hero() {
  const now = experiences[0];
  const shots = ["/jwang/screenshots/one-cut-rich-1.webp", "/jwang/screenshots/block-brawl-1.webp", "/jwang/screenshots/kizuna-1.webp"];
  const solo = projects.filter((p) => !p.featured).length;
  const all = [...stats, { value: String(solo), label: "side projects shipped solo", tone: "lilac" }];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 pt-28 pb-16 sm:pt-36 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <a href="#experience" className="chip !gap-2 !px-3 !py-1 !text-sm">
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
              <div key={s.value} className="card card-hover px-4 py-3" style={{ "--tilt": i % 2 ? "1deg" : "-1deg", "--sh": `var(--color-${s.tone})` } as React.CSSProperties}>
                <dt className="font-display text-2xl font-extrabold" style={{ color: `var(--color-${s.tone})` }}>{s.value}</dt>
                <dd className="text-xs font-medium text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <a href="#fun" className="fan relative mx-auto block aspect-[4/3] w-full max-w-md lg:max-w-none" aria-label="Some games I made">
          {shots.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt=""
              fetchPriority={i === 2 ? "high" : "low"}
              className="absolute inset-x-[6%] top-[10%] aspect-video w-[88%] rounded-2xl border border-edge object-cover shadow-[10px_10px_0_#000]"
            />
          ))}
          <p className="hand absolute -bottom-6 right-4 rotate-[-3deg] text-2xl text-muted">some things I made ↑ (hover me)</p>
        </a>
      </div>
    </section>
  );
}
