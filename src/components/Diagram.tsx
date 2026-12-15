import type { PipelineNode } from "@/data/portfolio";

const kind: Record<PipelineNode["type"], string> = {
  source: "sky",
  process: "lilac",
  storage: "sun",
  api: "mint",
  output: "coral",
};

/** A project's pipeline drawn as a vertical chain, with a pulse travelling down it. */
export default function Diagram({ nodes, tone }: { nodes: PipelineNode[]; tone: string }) {
  return (
    <div className="diagram relative" style={{ "--tone": `var(--color-${tone})`, "--run": `${(nodes.length - 1) * 3.05}rem` } as React.CSSProperties}>
      <span aria-hidden className="absolute top-5 bottom-5 left-[1.15rem] w-px bg-edge" />
      <span aria-hidden className="pulse absolute left-[calc(1.15rem-3px)] h-[7px] w-[7px] rounded-full" />
      <ol className="relative space-y-3">
        {nodes.map((n, i) => (
          <li key={n.id} className="flex items-center gap-3">
            <span
              className="grid h-[2.3rem] w-[2.3rem] shrink-0 place-items-center rounded-xl border bg-bg font-mono text-xs font-bold"
              style={{ borderColor: `var(--color-${kind[n.type]})`, color: `var(--color-${kind[n.type]})` }}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-xl border border-edge bg-paper/80 px-3.5 py-2">
              <span className="truncate text-sm font-semibold">{n.label}</span>
              <span className="font-mono text-[10px] tracking-wider text-faint uppercase">{n.type}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
