"use client";

import { useEffect, useRef, useState } from "react";
import { confetti } from "./confetti";

const links = [
  { href: "#work", label: "Work" },
  { href: "#fun", label: "Games" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Toolbox" },
];

/** Top bar. The logo throws confetti if you keep poking it. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const pokes = useRef(0);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const poke = (e: React.MouseEvent) => {
    pokes.current += 1;
    if (pokes.current % 3 === 0) {
      e.preventDefault();
      confetti(e.clientX, e.clientY);
    }
  };
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-bg/85 shadow-[0_2px_0_var(--color-ink)] backdrop-blur-md" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" onClick={poke} className="wiggle flex items-center gap-2.5" title="poke me">
          <span className="grid h-9 w-9 place-items-center rounded-xl border-2 border-ink bg-sun font-display text-sm font-extrabold shadow-[2px_2px_0_var(--color-ink)]">
            jw
          </span>
          <span className="hidden font-display text-lg font-bold sm:inline">jin wei</span>
        </a>
        <div className="flex items-center gap-1 text-sm font-medium">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden rounded-full px-3 py-1.5 transition hover:bg-ink/5 md:inline">
              {l.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-palette"))}
            className="ml-1 hidden items-center gap-1 rounded-lg border-2 border-ink/15 px-2 py-1 font-mono text-xs text-muted transition hover:border-ink sm:flex"
            aria-label="Open the command menu"
          >
            ⌘K
          </button>
          <a href="#contact" className="btn ml-2 !px-4 !py-1.5 bg-coral text-paper">
            Say hi
          </a>
        </div>
      </nav>
    </header>
  );
}
