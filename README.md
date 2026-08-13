# Firza — personal site

Personal blog/portfolio: Homepage, Notes (writing), Article detail, Project case studies, About. Next.js 16 (App Router) + TypeScript, styled from design tokens via Tailwind v4, content authored as MDX.

## Stack

- **Next.js 16**, App Router, TypeScript
- **Tailwind v4**, CSS-first (`@theme` in [app/globals.css](app/globals.css)) — every color/spacing/type value is a design token (`--background`, `--accent`, `--space-*`, etc.), light/dark via `[data-theme="dark"]`
- **next-themes** for light/dark switching (toggle in [components/theme-toggle.tsx](components/theme-toggle.tsx))
- **@next/mdx** + `rehype-pretty-code`/Shiki for content (notes + project case studies)

### ⚠️ Pinned to webpack, not Turbopack

`dev`/`build` run with `--webpack` (see [package.json](package.json)). Turbopack (Next 16's default) can't yet serialize `rehype-pretty-code`'s plugin options through its loader — a known upstream limitation, not fixable from here. Don't remove the flag until that's resolved upstream.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Project structure

```
app/                    routes (App Router)
  page.tsx                Homepage
  notes/page.tsx           Notes list
  notes/[slug]/page.tsx    Article detail — reads content/notes/*.mdx
  work/[slug]/page.tsx     Project case study — reads content/work/*.mdx
  about/page.tsx           About
  globals.css              design tokens + Tailwind @theme mapping
  icon.tsx                 generated favicon (sage "F" monogram, no logo asset needed)

components/
  primitives/              Container, Stack, Section, Heading, Text, MonoLabel, Link, Divider
  content/                 Tag, Callout, CodeBlock, Figure, Diagram, Quote, Sidenote — usable inside MDX
  blog/                    ArticleCard, ProjectCard, ArticleMeta
  nav.tsx, theme-toggle.tsx

content/
  notes/*.mdx              blog posts
  work/*.mdx                project case studies

lib/content.ts            frontmatter types + loaders (getAllNotes, getAllWork, getNote, getWork, ...)
mdx-components.tsx        maps MDX elements/shortcodes to the components above
```

## Adding a note

Create `content/notes/your-slug.mdx`:

```mdx
---
title: "Your title"
slug: "your-slug"          # must match the filename
date: "2026-08-20"          # ISO date, used for sort order (newest first)
excerpt: "One-sentence dek shown on cards and the detail page."
tags: ["kafka", "reliability"]
category: "Engineering"     # Engineering | Systems | Career | Books | Coffee
readingTime: "6 min"        # optional — omit to auto-compute from word count
eyebrow: "ENGINEERING / SYSTEMS"  # optional — overrides the detail-page eyebrow (defaults to CATEGORY)
---

Freeform prose paragraphs go here.

<Callout type="tradeoff">
  note | observation | tradeoff | lesson — pick one.
</Callout>

<Figure caption="Fig 1 — whatever">
  <Diagram nodes={["A", "B", "C"]} highlight={1} />
</Figure>

```go title="example.go"
func Example() {}
```

<Divider />
```

That's it — no route/index file to touch. `getAllNotes()` picks it up automatically (sorted by `date`, newest first), and it appears on the Homepage preview (top 3), the `/notes` list, and its own `/notes/your-slug` page.

## Adding a project (work)

Create `content/work/your-slug.mdx`:

```mdx
---
title: "Project title"
slug: "your-slug"
index: "03"                 # "PROJECT / 03" eyebrow + homepage ordering
date: "2026"                 # timeline — just a year is fine
excerpt: "One-sentence description shown on the ProjectCard."
tags: ["Go", "Kafka"]        # rendered as uppercase Tags
status: "Production"         # Production | In Progress | Archived
role: "Backend Engineer"
stats: ["Stat one", "Stat two", "Stat three"]  # the 3 highlight lines on the homepage card
---

## Context

## Problem

## Decision

## Result

## What I Learned
```

Each `## Heading` becomes a divided section on the case-study page (Context/Problem/Decision/etc. is the convention, but any headings work). Shows up on the Homepage "Selected work" grid and its own `/work/your-slug` page automatically.

## Design tokens

Everything visual (colors, type scale, spacing, radii, motion) lives as CSS custom properties in [app/globals.css](app/globals.css), then aliased into Tailwind's `@theme`. Don't hardcode a hex value or a raw pixel size in a component — use the token (`bg-accent`, `text-text-secondary`, `rounded-md`, `gap-4`, ...) so light/dark and future token changes stay centralized.
