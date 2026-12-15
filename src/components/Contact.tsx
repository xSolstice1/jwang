import { profile } from "@/data/portfolio";

export default function Contact() {
  const links = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", value: profile.linkedin.replace("https://", ""), href: profile.linkedin },
    { label: "GitHub", value: profile.github.replace("https://", ""), href: profile.github },
  ];
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
      <div className="reveal card relative overflow-hidden p-8 sm:p-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/jwang/art/contact.webp" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/20" />
        <div className="relative max-w-xl">
          <p className="eyebrow">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Building something with data and AI?</h2>
          <p className="mt-4 text-lg text-muted">I&apos;m open to data engineering, AI infrastructure and software engineering roles. Say hello.</p>
          <div className="mt-9 grid gap-3 sm:max-w-md">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-line bg-bg/50 px-5 py-4 backdrop-blur-sm transition hover:border-accent/40"
              >
                <span className="text-sm text-muted">{l.label}</span>
                <span className="flex items-center gap-2 text-sm font-medium">
                  {l.value}
                  <span className="transition group-hover:translate-x-0.5">→</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 text-xs text-faint">
        <p>© {new Date().getFullYear()} {profile.name} · {profile.location}</p>
        <p>Built with Next.js · art generated with Gemini</p>
      </footer>
    </section>
  );
}
