import { systemThinking } from "@/data/portfolio";
import Section from "./Section";

const icons: Record<string, React.ReactNode> = {
  scale: <path d="M4 20h16M7 16V9M12 16V4M17 16v-5" />,
  shield: <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Zm-3 9 2 2 4-4" />,
  database: <path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />,
  brain: <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1Zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1" />,
};

export default function Approach() {
  return (
    <Section
      id="approach"
      eyebrow="Approach"
      title="Production AI is mostly engineering."
      lede="Models get the attention; the data underneath decides whether they work. These are the rules I build by."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {systemThinking.map((s) => (
          <div key={s.title} className="reveal card card-hover p-7">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-accent">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {icons[s.icon]}
              </svg>
            </span>
            <h3 className="mt-5 text-lg font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-5">
              {s.principles.map((x) => (
                <li key={x} className="font-mono text-xs text-ink/70">→ {x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
