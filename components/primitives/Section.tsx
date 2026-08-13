import type { HTMLAttributes } from "react";

type SectionProps = HTMLAttributes<HTMLElement> & {
  tight?: boolean;
};

export function Section({ tight = false, className = "", ...rest }: SectionProps) {
  return (
    <section
      className={`${tight ? "py-16" : "py-20"} ${className}`}
      {...rest}
    />
  );
}
