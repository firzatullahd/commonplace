import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Stack } from "@/components/primitives/Stack";
import { Heading } from "@/components/primitives/Heading";
import { Text } from "@/components/primitives/Text";
import { MonoLabel } from "@/components/primitives/MonoLabel";
import { Link } from "@/components/primitives/Link";
import { ProjectCard } from "@/components/blog/ProjectCard";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { getAllWork, getAllNotes, resolveReadingTime } from "@/lib/content";

const currently = [
  { label: "Reading", value: "The Stormlight Archive / Pramoedya Ananta Toer" },
  { label: "Learning", value: "Distributed systems reliability" },
  { label: "Running", value: "Homelab: Debian + Tailscale + Hermes" },
  { label: "Making", value: "Better espresso, occasionally sourdough" },
  { label: "Thinking about", value: "Engineering systems that fail gracefully" },
];

export default async function HomePage() {
  const [work, notes] = await Promise.all([getAllWork(), getAllNotes()]);
  const previewNotes = notes.slice(0, 3);

  return (
    <div>
      <Section>
        <Container>
          <Stack gap="20px" className="max-w-[640px]">
            <MonoLabel tone="accent">BACKEND SOFTWARE ENGINEER</MonoLabel>
            <Heading level={1}>Hi, I&apos;m Firza.</Heading>
            <Text tone="secondary">
              I build backend systems and distributed services, and spend a fair amount of time
              thinking about reliability — and about making complicated things a little easier to
              understand.
            </Text>
            <Stack direction="row" gap="24px" style={{ marginTop: "4px" }}>
              <Link href="#work" arrow="→">
                View my work
              </Link>
              <Link href="/notes" arrow="→">
                Read my notes
              </Link>
            </Stack>
          </Stack>
        </Container>
      </Section>

      <div id="work">
        <Section tight>
          <Container>
            <MonoLabel className="mb-6 block">SELECTED WORK</MonoLabel>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {work.map((p) => (
                <ProjectCard
                  key={p.slug}
                  href={`/work/${p.slug}`}
                  index={p.index}
                  title={p.title}
                  description={p.excerpt}
                  stats={p.stats}
                />
              ))}
            </div>
          </Container>
        </Section>
      </div>

      <div id="notes">
        <Section tight>
          <Container>
            <Stack
              direction="row"
              justify="space-between"
              align="baseline"
              style={{ marginBottom: "8px" }}
            >
              <MonoLabel>NOTES</MonoLabel>
              <Link href="/notes" arrow="→">
                All notes
              </Link>
            </Stack>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {previewNotes.map((n) => (
                <ArticleCard
                  key={n.slug}
                  href={`/notes/${n.slug}`}
                  category={n.category.toUpperCase()}
                  readTime={resolveReadingTime(n)}
                  title={n.title}
                  excerpt={n.excerpt}
                />
              ))}
            </div>
          </Container>
        </Section>
      </div>

      <div id="about">
        <Section tight>
          <Container>
            <MonoLabel className="mb-5 block">CURRENTLY</MonoLabel>
            <Stack gap="10px">
              {currently.map((c) => (
                <Stack key={c.label} direction="row" gap="20px">
                  <span className="w-[140px] shrink-0 font-mono text-[12px] tracking-[0.04em] text-text-muted uppercase">
                    {c.label}
                  </span>
                  <Text tone="secondary" size="sm">
                    {c.value}
                  </Text>
                </Stack>
              ))}
            </Stack>
          </Container>
        </Section>
      </div>
    </div>
  );
}
