import type { PipelineNode } from "@/data/portfolio";

const tone: Record<PipelineNode["type"], string> = {
  source: "bg-accent-2",
  process: "bg-accent",
  storage: "bg-amber-300",
  api: "bg-accent-3",
  output: "bg-pink-400",
};

/** A project's architecture as a row (column on phones) of steps. */
export default function Flow({ nodes }: { nodes: PipelineNode[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {nodes.map((n, i) => (
        <li key={n.id} className="relative rounded-2xl border border-line bg-white/[0.02] p-4">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${tone[n.type]}`} />
            <span className="font-mono text-[11px] tracking-wider text-faint uppercase">
              {String(i + 1).padStart(2, "0")} · {n.type}
            </span>
          </div>
          <p className="mt-2 text-sm font-medium">{n.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{n.details}</p>
        </li>
      ))}
    </ol>
  );
}
