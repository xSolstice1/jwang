import type { ReactNode } from "react";

/** A page section with its eyebrow, heading and an optional lede. */
export default function Section({ id, eyebrow, title, lede, children }: { id: string; eyebrow: string; title: ReactNode; lede?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {lede && <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{lede}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}
