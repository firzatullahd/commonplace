import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Stack } from "@/components/primitives/Stack";
import { Heading } from "@/components/primitives/Heading";
import { Text } from "@/components/primitives/Text";
import { MonoLabel } from "@/components/primitives/MonoLabel";
import { Divider } from "@/components/primitives/Divider";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { getAllNotes, resolveReadingTime } from "@/lib/content";

export default async function NotesPage() {
  const notes = await getAllNotes();

  return (
    <Section>
      <Container>
        <Stack gap="8px" style={{ marginBottom: "40px" }}>
          <MonoLabel tone="accent">NOTES</MonoLabel>
          <Heading level={2}>Writing</Heading>
          <Text tone="secondary">
            Technical write-ups, short observations, learning notes, and the occasional book or
            coffee thought.
          </Text>
        </Stack>
        <Stack gap="0px">
          {notes.map((n, i) => (
            <div key={n.slug}>
              {i > 0 ? <Divider /> : null}
              <ArticleCard
                href={`/notes/${n.slug}`}
                category={n.category.toUpperCase()}
                readTime={resolveReadingTime(n)}
                title={n.title}
                excerpt={n.excerpt}
              />
            </div>
          ))}
        </Stack>
      </Container>
    </Section>
  );
}
