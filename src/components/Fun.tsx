import { projects } from "@/data/portfolio";
import Section from "./Section";
import { Chips, Details, Featured, Small } from "./Work";

const tilts = ["-1.2deg", "1deg", "-0.6deg", "1.4deg"];
const tags = ["bg-coral", "bg-mint", "bg-sun", "bg-sky"];
const tones = ["coral", "mint", "sun", "sky"];

/** The games, big and a little crooked, then the smaller side projects. */
export default function Fun() {
  const order = ["kizuna-survivors", "block-brawl", "one-cut-rich", "flapworld"];
  const games = projects.filter((p) => p.fun).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const lead = projects.filter((p) => p.lead);
  const rest = projects.filter((p) => !p.fun && !p.featured && !p.lead);
  return (
    <section id="fun" className="relative overflow-hidden border-y border-edge bg-lilac/[0.05]">
      <Section
        id="fun-inner"
        eyebrow="side projects"
        title={<>Whole products, <span className="marker" style={{ "--mk": "var(--color-coral)" } as React.CSSProperties}>shipped solo</span>.</>}
        lede="After hours I build complete apps end to end: LLM tooling, Rust and WebAssembly clients, auth and cloud saves, real-time multiplayer, bot AI and automated release pipelines. A lot of them happen to be games."
      >
        <div className="mb-10 space-y-10">
          {lead.map((p) => (
            <Featured key={p.id} p={p} i={3} />
          ))}
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          {games.map((p, i) => (
            <article key={p.id} className="reveal card card-hover overflow-hidden" style={{ "--tilt": tilts[i % tilts.length], "--sh": `var(--color-${tones[i % tones.length]})` } as React.CSSProperties}>
              <div className="relative overflow-hidden border-b border-edge">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.screenshots?.[0]} alt={`${p.title}`} loading="lazy" className="aspect-video w-full object-cover" />
                <span className={`chip absolute top-3 left-3 ${tags[i % tags.length]}`}>{p.techStack[0]}</span>
              </div>
              <div className="p-6 sm:p-7">
                <h3 className="text-2xl font-extrabold tracking-tight">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">{p.problem}</p>
                <div className="mt-4">
                  <Chips items={p.techStack} max={5} />
                </div>
                <Details p={p} label="Peek under the hood" />
              </div>
            </article>
          ))}
        </div>
        <p className="reveal hand mt-16 text-3xl">and some smaller bits →</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {rest.map((p, i) => (
            <Small key={p.id} p={p} i={i} />
          ))}
        </div>
      </Section>
    </section>
  );
}
