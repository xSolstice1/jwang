const COLORS = ["#ff6b4a", "#ffc93c", "#3ecf8e", "#a78bfa", "#5ab8ff"];

/** A short burst of confetti from (x, y). Plain DOM nodes with a CSS animation, removed after. */
export function confetti(x = window.innerWidth / 2, y = window.innerHeight / 3, n = 36) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = "confetti";
    const angle = Math.random() * Math.PI * 2;
    const dist = 120 + Math.random() * 260;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.background = COLORS[i % COLORS.length];
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist + 220}px`);
    el.style.setProperty("--rot", `${(Math.random() - 0.5) * 720}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1500);
  }
}
