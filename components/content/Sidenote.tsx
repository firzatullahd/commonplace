import type { ReactNode } from "react";

type SidenoteProps = {
  number: number;
  children: ReactNode;
};

export function Sidenote({ number, children }: SidenoteProps) {
  return (
    <span className="relative">
      <sup className="ml-[2px] font-mono text-[11px] text-accent">{number}</sup>
      <span className="mt-1 block border-l border-border pl-[10px] font-mono text-xs text-text-muted">
        {children}
      </span>
    </span>
  );
}
