import type { CSSProperties, HTMLAttributes } from "react";

type StackProps = HTMLAttributes<HTMLDivElement> & {
  direction?: CSSProperties["flexDirection"];
  gap?: string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
};

export function Stack({
  direction = "column",
  gap = "16px",
  align,
  justify,
  style,
  className = "",
  ...rest
}: StackProps) {
  return (
    <div
      className={`flex ${className}`}
      style={{ flexDirection: direction, gap, alignItems: align, justifyContent: justify, ...style }}
      {...rest}
    />
  );
}
