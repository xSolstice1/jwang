import { projects } from "@/data/portfolio";
import Section from "./Section";
import { Chips, Details, Small } from "./Work";

const tilts = ["-1.2deg", "1deg", "-0.6deg", "1.4deg"];
const tags = ["bg-coral", "bg-mint", "bg-sun", "bg-sky"];

/** The games, big and a little crooked, then the smaller side projects. */
export default function Fun() {
  const order = ["kizuna-survivors", "block-brawl", "one-cut-rich", "flapworld"];
  const games = projects.filter((p) => p.fun).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const rest = projects.filter((p) => !p.fun && !p.featured);
  return (
    <section id="fun" className="relative overflow-hidden border-y-2 border-ink bg-sun/25">
      <div className="pointer-events-none absolute top-0 right-0 hidden h-full w-1/2 lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/jwang/art/fun.webp" alt="" loading="lazy" className="melt absolute top-4 right-0 w-[560px] mix-blend-multiply" />
      </div>
      <Section
        id="fun-inner"
        eyebrow="for fun"
        title={<>I also make games. <span className="marker" style={{ "--mk": "var(--color-coral)" } as React.CSSProperties}>A lot</span> of games.</>}
        lede="Engines, bots, multiplayer, economies and release pipelines, built start to finish on my own. Mostly Rust and WebAssembly."
      >
        <div className="grid gap-8 md:grid-cols-2">
          {games.map((p, i) => (
            <article key={p.id} className="reveal card card-hover overflow-hidden" style={{ "--tilt": tilts[i % tilts.length], transform: `rotate(${i % 2 ? 0.5 : -0.5}deg)` } as React.CSSProperties}>
              <div className="relative overflow-hidden border-b-2 border-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.screenshots?.[0]} alt={`${p.title}`} loading="lazy" className="aspect-video w-full object-cover" />
                <span className={`chip absolute top-3 left-3 shadow-[2px_2px_0_var(--color-ink)] ${tags[i % tags.length]}`}>{p.techStack[0]}</span>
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
