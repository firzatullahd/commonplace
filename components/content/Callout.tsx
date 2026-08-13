import type { ReactNode } from "react";

const labels = {
  note: "NOTE",
  observation: "OBSERVATION",
  tradeoff: "TRADEOFF",
  lesson: "LESSON",
} as const;

type CalloutProps = {
  type?: keyof typeof labels;
  children: ReactNode;
};

export function Callout({ type = "note", children }: CalloutProps) {
  return (
    <div className="rounded-r-sm border-l-2 border-accent bg-surface-subtle px-[18px] py-[14px]">
      <div className="mb-[6px] font-mono text-xs tracking-[0.06em] text-accent">
        {labels[type]}
      </div>
      <div className="font-sans text-base leading-body text-text-primary">{children}</div>
    </div>
  );
}
