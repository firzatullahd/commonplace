import { Container } from "@/components/primitives/Container";
import { Section } from "@/components/primitives/Section";
import { Stack } from "@/components/primitives/Stack";
import { Heading } from "@/components/primitives/Heading";
import { Text } from "@/components/primitives/Text";
import { MonoLabel } from "@/components/primitives/MonoLabel";
import { Link } from "@/components/primitives/Link";

const principles = [
  "Understand the failure mode.",
  "Prefer simple systems until complexity earns its place.",
  "Observability is part of the feature.",
  "Production teaches things staging cannot.",
  "Engineering should make someone's work easier.",
];

export default function AboutPage() {
  return (
    <Section>
      <Container className="max-w-[var(--article-width)]">
        <Stack gap="12px" style={{ marginBottom: "48px" }}>
          <Heading level={1}>About</Heading>
          <Text tone="secondary" size="lg">
            Backend engineer. I like finding the part of a system that will fail at 2 AM before it
            actually does.
          </Text>
        </Stack>

        <Stack gap="16px" style={{ marginBottom: "48px" }}>
          <MonoLabel tone="accent">WHAT I WORK ON</MonoLabel>
          <Text article>
            Backend systems, distributed systems, reliability. Most of my work happens behind
            APIs: Go services, Kafka consumers, databases, and the failure modes between them.
          </Text>
        </Stack>

        <Stack gap="16px" style={{ marginBottom: "48px" }}>
          <MonoLabel tone="accent">HOW I THINK ABOUT ENGINEERING</MonoLabel>
          <Stack gap="10px">
            {principles.map((line) => (
              <Text as="p" article key={line}>
                — {line}
              </Text>
            ))}
          </Stack>
        </Stack>

        <Stack gap="16px" style={{ marginBottom: "48px" }}>
          <MonoLabel tone="accent">OUTSIDE ENGINEERING</MonoLabel>
          <Text article>
            Away from work, I spend an unreasonable amount of time learning how espresso
            extraction works. My interests tend to rotate between distributed systems, fantasy
            novels, homelab projects, and whatever rabbit hole I found that week.
          </Text>
        </Stack>

        <Stack gap="16px">
          <MonoLabel tone="accent">CONTACT</MonoLabel>
          <Stack direction="row" gap="24px">
            <Link href="https://github.com/firzatullahd" arrow="↗">
              GitHub
            </Link>
            <Link href="https://linkedin.com/firzatullahd" arrow="↗">
              LinkedIn
            </Link>
            <Link href="mailto:firzatullahdwikoramadhan@gmail.com" arrow="→">
              Email
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Section>
  );
}
