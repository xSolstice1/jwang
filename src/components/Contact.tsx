import { profile } from "@/data/portfolio";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, bg: "bg-sun" },
    { label: "LinkedIn", value: "in/angjw", href: profile.linkedin, bg: "bg-sky" },
    { label: "GitHub", value: "xSolstice1", href: profile.github, bg: "bg-mint" },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pt-8 pb-16">
      <div className="reveal card relative overflow-hidden p-8 sm:p-14" style={{ boxShadow: "8px 8px 0 var(--color-coral)", borderColor: "var(--color-coral)" }}>
        <p aria-hidden className="pointer-events-none absolute -right-6 -bottom-16 font-display text-[16rem] leading-none font-extrabold text-ink/[0.04] select-none">hi!</p>
        <div className="relative max-w-lg">
          <p className="eyebrow">say hi!</p>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">Let&apos;s make something cool.</h2>
          <p className="mt-4 text-lg text-muted">AI engineering, data engineering, or anything where LLMs meet real data: my inbox is open.</p>
          <div className="mt-8 flex flex-col gap-3 sm:max-w-sm">
            {links.map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className={`btn justify-between ${l.bg}`}>
                <span>{l.label}</span>
                <span className="font-medium">{l.value} →</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <p>© {new Date().getFullYear()} {profile.name} · made in {profile.location}</p>
        <p>
          psst: press <kbd className="chip">/</kbd> or <kbd className="chip">⌘K</kbd>
        </p>
      </footer>
    </section>
  );
}
