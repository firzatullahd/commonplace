import { notFound } from "next/navigation";
import { getNote, getNoteSlugs, resolveReadingTime, resolveEyebrow } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Stack } from "@/components/primitives/Stack";
import { Heading } from "@/components/primitives/Heading";
import { Text } from "@/components/primitives/Text";
import { MonoLabel } from "@/components/primitives/MonoLabel";

export function generateStaticParams() {
  return getNoteSlugs().map((slug) => ({ slug }));
}

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(
    new Date(iso)
  );
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getNoteSlugs().includes(slug)) notFound();

  const { default: NoteBody, frontmatter } = await getNote(slug);
  const readingTime = resolveReadingTime(frontmatter);

  return (
    <Section>
      <Container className="max-w-[var(--article-width)]">
        <div className="mb-8">
          <Stack gap="12px">
            <MonoLabel tone="accent">{resolveEyebrow(frontmatter)}</MonoLabel>
            <Heading level={1} className="!text-4xl">
              {frontmatter.title}
            </Heading>
            <Text tone="secondary" size="lg">
              {frontmatter.excerpt}
            </Text>
            <MonoLabel>
              {formatDate(frontmatter.date)} · {readingTime} read
            </MonoLabel>
          </Stack>
        </div>

        <div className="flex flex-col gap-6">
          <NoteBody />
        </div>
      </Container>
    </Section>
  );
}
