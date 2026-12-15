"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#approach", label: "Approach" },
  { href: "#skills", label: "Skills" },
];

/** Sticky top bar: clear over the hero, frosted once the page scrolls. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-bg/75 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 font-medium tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-[11px] font-bold text-bg">
            JW
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-1 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hidden rounded-full px-3 py-1.5 text-muted transition hover:text-ink md:inline">
              {l.label}
            </a>
          ))}
          <a href="#contact" className="ml-2 rounded-full bg-ink px-4 py-1.5 font-medium text-bg transition hover:opacity-85">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
