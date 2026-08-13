import type { ReactNode } from "react";

type FigureProps = {
  children: ReactNode;
  caption?: string;
};

export function Figure({ children, caption }: FigureProps) {
  return (
    <figure className="m-0">
      <div className="overflow-hidden rounded-md border border-border bg-surface">{children}</div>
      {caption ? (
        <figcaption className="mt-2 font-mono text-xs text-text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
