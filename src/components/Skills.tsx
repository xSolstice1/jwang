import { education, skillCategories } from "@/data/portfolio";
import Section from "./Section";

const heads = ["bg-sky", "bg-lilac", "bg-mint", "bg-sun", "bg-coral"];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="my toolbox" title="What I reach for." lede={<>The <span className="chip bg-sun">yellow ones</span> I use pretty much every day.</>}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c, i) => (
          <div key={c.name} className="reveal card overflow-hidden">
            <h3 className={`border-b-2 border-edge px-5 py-3 text-base font-bold ${heads[i % heads.length]}`}>{c.name}</h3>
            <div className="flex flex-wrap gap-1.5 p-5">
              {c.skills.map((s) => (
                <span key={s.name} className={`chip ${s.proficiency === "core" ? "bg-sun" : s.proficiency === "familiar" ? "!border-edge/30 !text-muted" : ""}`}>
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="reveal card flex flex-col justify-center bg-lilac/10 p-6">
          <p className="hand text-3xl leading-tight">always learning something new. currently: making bots play like people 🤖</p>
        </div>
      </div>
      <h3 className="reveal mt-16 text-2xl font-extrabold">School 🎓</h3>
      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <details key={e.school} className="reveal card p-6">
            <summary>
              <p className="font-mono text-xs text-muted">{e.school} · {e.year}</p>
              <h4 className="mt-1.5 font-display text-lg font-bold leading-snug">{e.degree}</h4>
              <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-coral">
                The good grades
                <svg className="chev h-4 w-4 transition" viewBox="0 0 20 20" fill="currentColor" aria-hidden><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
              </p>
            </summary>
            {Object.entries(e.achievements).map(([k, v]) => (
              <div key={k} className="mt-4">
                <p className="text-sm font-semibold">{k}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {v.map((m) => (
                    <span key={m} className="chip !whitespace-normal">{m}</span>
                  ))}
                </div>
              </div>
            ))}
          </details>
        ))}
      </div>
    </Section>
  );
}
