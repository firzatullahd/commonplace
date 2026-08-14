"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/primitives/Container";
import { Stack } from "@/components/primitives/Stack";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "/", label: "Work", match: (p: string) => p === "/" },
  { href: "/notes", label: "Notes", match: (p: string) => p.startsWith("/notes") },
  { href: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-10 border-b border-border bg-background">
      <Container>
        <Stack direction="row" align="center" justify="space-between" style={{ height: "64px" }}>
          <NextLink href="/" className="font-sans text-lg font-bold text-text-primary no-underline">
            Firza
          </NextLink>
          <Stack direction="row" align="center" gap="28px">
            {navItems.map((item) => {
              const active = item.match(pathname);
              return (
                <NextLink
                  key={item.href}
                  href={item.href}
                  className={`font-sans text-sm no-underline ${
                    active ? "font-semibold text-text-primary" : "text-text-secondary"
                  }`}
                >
                  {item.label}
                </NextLink>
              );
            })}
            <a
              href="https://github.com/firzatullahd"
              target="_blank"
              rel="noreferrer"
              className="font-sans text-sm text-text-secondary no-underline"
            >
              GitHub ↗
            </a>
            <ThemeToggle />
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
