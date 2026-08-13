import type { HTMLAttributes } from "react";

export function Tag({ className = "", ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={`inline-block rounded-pill border border-border px-[7px] py-[3px] font-mono text-[12px] text-text-secondary ${className}`}
      {...rest}
    />
  );
}
