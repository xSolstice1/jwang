import { systemThinking } from "@/data/portfolio";
import Section from "./Section";

const looks = [
  { bg: "bg-sky", emoji: "📈", tilt: "-1deg" },
  { bg: "bg-mint", emoji: "🛟", tilt: "1deg" },
  { bg: "bg-sun", emoji: "🧩", tilt: "-0.8deg" },
  { bg: "bg-lilac", emoji: "🧠", tilt: "1.2deg" },
];

export default function Approach() {
  return (
    <Section
      id="approach"
      eyebrow="how I think"
      title={<>The model gets the fame. <span className="marker">The data does the work.</span></>}
      lede="Four things I keep coming back to when I build."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {systemThinking.map((s, i) => (
          <div key={s.title} className="reveal card card-hover p-6" style={{ "--tilt": looks[i].tilt } as React.CSSProperties}>
            <span className={`grid h-12 w-12 place-items-center rounded-2xl border-2 border-ink text-2xl ${looks[i].bg}`}>{looks[i].emoji}</span>
            <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
