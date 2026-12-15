import type { ReactNode } from "react";

/** A page section: a handwritten eyebrow, a heading and an optional lede. */
export default function Section({ id, eyebrow, title, lede, children }: { id: string; eyebrow: string; title: ReactNode; lede?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-20 sm:py-24">
      <div className="reveal max-w-2xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">{title}</h2>
        {lede && <p className="mt-4 text-lg leading-relaxed text-muted text-pretty">{lede}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}
