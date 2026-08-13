import type { HTMLAttributes } from "react";

type MonoLabelProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "muted" | "accent";
};

export function MonoLabel({ tone = "muted", className = "", ...rest }: MonoLabelProps) {
  return (
    <span
      className={`font-mono text-xs tracking-[0.06em] uppercase ${
        tone === "accent" ? "text-accent" : "text-text-muted"
      } ${className}`}
      {...rest}
    />
  );
}
