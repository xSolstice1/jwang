import { experiences } from "@/data/portfolio";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've built it.">
      <ol className="relative space-y-6 border-l border-line pl-8 sm:pl-10">
        {experiences.map((e, i) => (
          <li key={e.company} className="reveal relative">
            <span className={`absolute top-8 -left-[37px] h-3 w-3 rounded-full border-2 border-bg sm:-left-[45px] ${i === 0 ? "bg-accent-3" : "bg-faint"}`} />
            <div className="card p-7 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight">
                  {e.role} <span className="text-muted">· {e.company}</span>
                </h3>
                <p className="font-mono text-xs text-faint">{e.period} · {e.location}</p>
              </div>
              {e.description && <p className="mt-2 text-sm text-muted">{e.description}</p>}
              <ul className="mt-5 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
                {e.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {e.techStack.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
