import { education, skillCategories } from "@/data/portfolio";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="What I work with." lede={<>Filled chips are the ones I use every day.</>}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c) => (
          <div key={c.name} className="reveal card p-6">
            <h3 className="text-sm font-medium text-ink/90">{c.name}</h3>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {c.skills.map((s) => (
                <span
                  key={s.name}
                  className={`chip ${s.proficiency === "core" ? "!border-accent/30 !bg-accent/10 !text-ink" : s.proficiency === "familiar" ? "opacity-70" : ""}`}
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <h3 className="reveal mt-14 text-sm font-medium text-muted">Education</h3>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {education.map((e) => (
          <details key={e.school} className="reveal card group p-6">
            <summary>
              <p className="font-mono text-[11px] tracking-wider text-faint uppercase">{e.school} · {e.year}</p>
              <h3 className="mt-2 text-sm font-medium leading-snug text-ink/90">{e.degree}</h3>
              <p className="mt-3 flex items-center gap-1.5 text-xs text-accent">
                Honours
                <svg className="chev h-3.5 w-3.5 transition" viewBox="0 0 20 20" fill="currentColor" aria-hidden><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
              </p>
            </summary>
            {Object.entries(e.achievements).map(([k, v]) => (
              <div key={k} className="mt-4">
                <p className="text-xs text-muted">{k}</p>
                <ul className="mt-1.5 space-y-1">
                  {v.map((m) => (
                    <li key={m} className="text-xs text-ink/75">{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </details>
        ))}
      </div>
    </Section>
  );
}
