"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { confetti } from "./confetti";

type Item = { label: string; hint: string; run: () => void };

/** ⌘K / Ctrl+K / "/" menu: jump around, copy the email, open links, or party. */
export default function Palette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [toast, setToast] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    return [
      { label: "Work", hint: "the day-job stuff", run: go("work") },
      { label: "Side projects", hint: "built solo", run: go("fun") },
      { label: "Experience", hint: "where I've worked", run: go("experience") },
      { label: "Toolbox", hint: "skills & school", run: go("skills") },
      { label: "Contact", hint: "say hi", run: go("contact") },
      {
        label: "Copy email",
        hint: profile.email,
        run: () => {
          navigator.clipboard?.writeText(profile.email);
          setToast("Email copied!");
          setTimeout(() => setToast(""), 1600);
        },
      },
      { label: "LinkedIn", hint: "opens a new tab", run: () => window.open(profile.linkedin, "_blank") },
      { label: "GitHub", hint: "opens a new tab", run: () => window.open(profile.github, "_blank") },
      { label: "Party time", hint: "you know you want to", run: () => confetti() },
    ];
  }, []);

  const shown = items.filter((i) => (i.label + " " + i.hint).toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement;
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setQ("");
        setSel(0);
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => {
      setQ("");
      setSel(0);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 0);
  }, [open]);

  const pick = (i: Item | undefined) => {
    if (!i) return;
    setOpen(false);
    i.run();
  };

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/60 px-4 pt-[18vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div className="card w-full max-w-md overflow-hidden" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Command menu">
            <input
              ref={input}
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setSel(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setSel((s) => Math.min(s + 1, shown.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setSel((s) => Math.max(s - 1, 0));
                } else if (e.key === "Enter") {
                  pick(shown[sel]);
                }
              }}
              placeholder="Where to?"
              className="w-full border-b-2 border-edge bg-transparent px-5 py-4 text-lg outline-none placeholder:text-faint"
            />
            <ul className="max-h-80 overflow-y-auto p-2">
              {shown.map((i, k) => (
                <li key={i.label}>
                  <button
                    type="button"
                    onMouseEnter={() => setSel(k)}
                    onClick={() => pick(i)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left ${k === sel ? "bg-sun" : ""}`}
                  >
                    <span className="font-medium">{i.label}</span>
                    <span className="text-xs text-muted">{i.hint}</span>
                  </button>
                </li>
              ))}
              {shown.length === 0 && <li className="px-3 py-4 text-sm text-muted">Nothing here. Try &quot;party&quot;.</li>}
            </ul>
          </div>
        </div>
      )}
      {toast && <div className="card fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 px-5 py-3 text-sm font-medium">{toast}</div>}
    </>
  );
}
