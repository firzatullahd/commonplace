import type { ElementType, HTMLAttributes } from "react";

const tones = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
} as const;

const sizes = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
} as const;

type TextProps = HTMLAttributes<HTMLElement> & {
  as?: ElementType;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  article?: boolean;
};

export function Text({
  as: Tag = "p",
  tone = "primary",
  size = "base",
  article = false,
  className = "",
  ...rest
}: TextProps) {
  return (
    <Tag
      className={`font-sans ${tones[tone]} ${article ? "text-article leading-article" : `${sizes[size]} leading-body`} ${className}`}
      {...rest}
    />
  );
}
