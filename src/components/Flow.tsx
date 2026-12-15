import type { PipelineNode } from "@/data/portfolio";

const tone: Record<PipelineNode["type"], string> = {
  source: "bg-sky",
  process: "bg-lilac",
  storage: "bg-sun",
  api: "bg-mint",
  output: "bg-coral",
};

/** A project's architecture: numbered steps, coloured by kind. */
export default function Flow({ nodes }: { nodes: PipelineNode[] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {nodes.map((n, i) => (
        <li key={n.id} className="rounded-2xl border-2 border-ink bg-paper p-4">
          <div className="flex items-center gap-2">
            <span className={`grid h-6 w-6 place-items-center rounded-full border-2 border-ink text-[11px] font-bold ${tone[n.type]}`}>{i + 1}</span>
            <span className="font-mono text-[11px] tracking-wider text-muted uppercase">{n.type}</span>
          </div>
          <p className="mt-2 text-sm font-semibold">{n.label}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{n.details}</p>
        </li>
      ))}
    </ol>
  );
}
