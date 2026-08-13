import type { HTMLAttributes } from "react";

export function Container({ className = "", ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`mx-auto max-w-[var(--content-width)] px-5 sm:px-10 ${className}`}
      {...rest}
    />
  );
}
