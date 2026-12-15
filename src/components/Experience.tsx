import { experiences } from "@/data/portfolio";
import Section from "./Section";

const dots = ["bg-mint", "bg-sky", "bg-lilac"];

export default function Experience() {
  return (
    <Section id="experience" eyebrow="the journey so far" title="Where I've worked.">
      <ol className="space-y-8">
        {experiences.map((e, i) => (
          <li key={e.company} className="reveal card p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className={`h-4 w-4 rounded-full border-2 border-ink ${dots[i % dots.length]}`} />
                <h3 className="text-2xl font-extrabold tracking-tight">{e.company}</h3>
                {i === 0 && <span className="chip bg-mint">now</span>}
              </div>
              <p className="font-mono text-xs text-muted">{e.period} · {e.location}</p>
            </div>
            <p className="mt-1.5 pl-7 font-medium">{e.role}</p>
            {e.description && <p className="mt-1 pl-7 text-sm text-muted">{e.description}</p>}
            <ul className="mt-5 grid gap-x-8 gap-y-2.5 pl-7 md:grid-cols-2">
              {e.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm leading-relaxed">
                  <span aria-hidden className="text-coral">✦</span>
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-1.5 pl-7">
              {e.techStack.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
