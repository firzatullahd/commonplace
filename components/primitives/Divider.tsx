import type { HTMLAttributes } from "react";

export function Divider({ className = "", ...rest }: HTMLAttributes<HTMLHRElement>) {
  return <hr className={`m-0 border-0 border-t border-t-border ${className}`} {...rest} />;
}
