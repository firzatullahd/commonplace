import type { MDXComponents } from "mdx/types";
import { Heading } from "@/components/primitives/Heading";
import { Text } from "@/components/primitives/Text";
import { Callout } from "@/components/content/Callout";
import { Quote } from "@/components/content/Quote";
import { Sidenote } from "@/components/content/Sidenote";
import { Figure } from "@/components/content/Figure";
import { Diagram } from "@/components/content/Diagram";
import { Pre } from "@/components/content/CodeBlock";
import { Divider } from "@/components/primitives/Divider";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: (props) => <Heading level={1} {...props} />,
    h2: (props) => <Heading level={2} {...props} />,
    h3: (props) => <Heading level={3} {...props} />,
    h4: (props) => <Heading level={4} {...props} />,
    p: (props) => <Text as="p" article {...props} />,
    pre: Pre,
    hr: Divider,
    Divider,
    Callout,
    Quote,
    Sidenote,
    Figure,
    Diagram,
    ...components,
  };
}
