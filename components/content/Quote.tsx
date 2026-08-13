import type { ReactNode } from "react";

type QuoteProps = {
  children: ReactNode;
  cite?: string;
};

export function Quote({ children, cite }: QuoteProps) {
  return (
    <blockquote className="border-l-2 border-border-strong py-1 pl-5 font-sans text-lg leading-article text-text-primary italic">
      {children}
      {cite ? (
        <div className="mt-2 font-mono text-xs text-text-muted not-italic">{cite}</div>
      ) : null}
    </blockquote>
  );
}
