type DiagramProps = {
  nodes: string[];
  highlight?: number;
};

export function Diagram({ nodes, highlight }: DiagramProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 p-8">
      {nodes.map((node, i) => (
        <span key={node} className="flex items-center gap-2">
          <span
            className={`rounded-md border px-4 py-[10px] font-mono text-sm ${
              i === highlight
                ? "border-accent bg-accent-soft text-accent"
                : "border-border-strong bg-surface text-text-primary"
            }`}
          >
            {node}
          </span>
          {i < nodes.length - 1 ? <span className="text-text-muted">→</span> : null}
        </span>
      ))}
    </div>
  );
}
