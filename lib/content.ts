import { readFileSync, readdirSync } from "fs";
import path from "path";
import type { ComponentType } from "react";

const notesDir = path.join(process.cwd(), "content/notes");
const workDir = path.join(process.cwd(), "content/work");

export type NoteCategory = "Engineering" | "Systems" | "Career" | "Books" | "Coffee";

export type NoteFrontmatter = {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  tags: string[];
  category: NoteCategory;
  /** Verbatim override from the design copy (e.g. "8 min"). Omit to compute from word count. */
  readingTime?: string;
  /** Verbatim eyebrow override for notes whose source design shows a compound eyebrow (e.g. "ENGINEERING / SYSTEMS"). Defaults to category.toUpperCase(). */
  eyebrow?: string;
};

export type WorkFrontmatter = {
  title: string;
  slug: string;
  index: string;
  date: string;
  excerpt: string;
  tags: string[];
  status: "Production" | "In Progress" | "Archived";
  role: string;
  stats: string[];
};

type MDXModule<F> = { default: ComponentType; frontmatter: F };

function slugsIn(dir: string): string[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getNoteSlugs(): string[] {
  return slugsIn(notesDir);
}

export function getWorkSlugs(): string[] {
  return slugsIn(workDir);
}

export async function getNote(slug: string): Promise<MDXModule<NoteFrontmatter>> {
  return (await import(`../content/notes/${slug}.mdx`)) as unknown as MDXModule<NoteFrontmatter>;
}

export async function getWork(slug: string): Promise<MDXModule<WorkFrontmatter>> {
  return (await import(`../content/work/${slug}.mdx`)) as unknown as MDXModule<WorkFrontmatter>;
}

/** word-count / 200wpm, rounded up to the nearest minute (min 1) — only used when a note has no verbatim readingTime override. */
export function computedReadingTime(slug: string): string {
  const raw = readFileSync(path.join(notesDir, `${slug}.mdx`), "utf8");
  const body = raw.replace(/^---[\s\S]*?---/, "");
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min`;
}

export function resolveReadingTime(frontmatter: NoteFrontmatter): string {
  return frontmatter.readingTime ?? computedReadingTime(frontmatter.slug);
}

export function resolveEyebrow(frontmatter: NoteFrontmatter): string {
  return frontmatter.eyebrow ?? frontmatter.category.toUpperCase();
}

/** All notes' frontmatter, newest first — for the Notes list and homepage preview. */
export async function getAllNotes(): Promise<NoteFrontmatter[]> {
  const modules = await Promise.all(getNoteSlugs().map((slug) => getNote(slug)));
  return modules
    .map((m) => m.frontmatter)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** All work items' frontmatter, ordered by index — for the homepage "Selected work" section. */
export async function getAllWork(): Promise<WorkFrontmatter[]> {
  const modules = await Promise.all(getWorkSlugs().map((slug) => getWork(slug)));
  return modules.map((m) => m.frontmatter).sort((a, b) => a.index.localeCompare(b.index));
}
