import type { HTMLAttributes } from "react";

const sizes = {
  1: "text-5xl",
  2: "text-3xl",
  3: "text-2xl",
  4: "text-xl",
} as const;

const weights = {
  1: "font-bold",
  2: "font-bold",
  3: "font-semibold",
  4: "font-semibold",
} as const;

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  level?: 1 | 2 | 3 | 4;
};

export function Heading({ level = 2, className = "", ...rest }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={`font-sans ${sizes[level]} ${weights[level]} leading-tight tracking-[-0.01em] text-text-primary ${className}`}
      {...rest}
    />
  );
}
