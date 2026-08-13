import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  arrow?: string;
  muted?: boolean;
  children: ReactNode;
};

export function Link({ href, arrow, muted = false, className = "", children, ...rest }: LinkProps) {
  const classes = `font-sans bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat pb-[2px] transition-[background-size,color] duration-[var(--transition-default)] ease-[var(--ease-standard)] hover:bg-[length:100%_1px] ${
    muted ? "text-text-secondary" : "text-accent hover:text-accent-hover"
  } ${className}`;

  const content = (
    <>
      {children}
      {arrow ? ` ${arrow}` : ""}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <NextLink href={href} className={classes} {...rest}>
        {content}
      </NextLink>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}
