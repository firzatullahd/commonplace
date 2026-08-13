import { notFound } from "next/navigation";
import { getWork, getWorkSlugs } from "@/lib/content";
import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Stack } from "@/components/primitives/Stack";
import { Heading } from "@/components/primitives/Heading";
import { Text } from "@/components/primitives/Text";
import { MonoLabel } from "@/components/primitives/MonoLabel";
import { Tag } from "@/components/content/Tag";

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!getWorkSlugs().includes(slug)) notFound();

  const { default: WorkBody, frontmatter } = await getWork(slug);
  const meta: [string, string][] = [
    ["ROLE", frontmatter.role],
    ["TIMELINE", frontmatter.date],
    ["SYSTEMS", frontmatter.tags.join(" / ")],
    ["STATUS", frontmatter.status],
  ];

  return (
    <Section>
      <Container className="max-w-[var(--article-width)]">
        <div className="mb-12">
          <Stack gap="16px">
            <MonoLabel tone="accent">PROJECT / {frontmatter.index}</MonoLabel>
            <Heading level={1} className="!text-4xl">
              {frontmatter.title}
            </Heading>
            <Text tone="secondary" size="lg">
              {frontmatter.excerpt}
            </Text>
            <Stack direction="row" gap="12px" style={{ marginTop: "4px" }}>
              {frontmatter.tags.map((t) => (
                <Tag key={t}>{t.toUpperCase()}</Tag>
              ))}
            </Stack>
          </Stack>
        </div>

        <div className="mb-12 flex flex-wrap gap-8 border-t border-b border-border py-5">
          {meta.map(([k, v]) => (
            <Stack key={k} gap="4px">
              <MonoLabel>{k}</MonoLabel>
              <Text size="sm">{v}</Text>
            </Stack>
          ))}
        </div>

        <div className="prose-sections flex flex-col gap-7">
          <WorkBody />
        </div>
      </Container>
    </Section>
  );
}
