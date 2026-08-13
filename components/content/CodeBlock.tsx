"use client";

import { useRef, useState, type HTMLAttributes } from "react";

export function Pre({ children, ...rest }: HTMLAttributes<HTMLPreElement>) {
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  function copy() {
    const code = preRef.current?.textContent ?? "";
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  return (
    <div className="relative overflow-hidden rounded-md border border-border">
      <button
        type="button"
        onClick={copy}
        className="absolute top-2 right-3 font-mono text-xs text-text-muted"
      >
        {copied ? "copied" : "copy"}
      </button>
      <pre
        ref={preRef}
        className="m-0 overflow-x-auto bg-code-background p-4 font-mono text-[14px] leading-[1.6] text-text-primary"
        {...rest}
      >
        {children}
      </pre>
    </div>
  );
}
