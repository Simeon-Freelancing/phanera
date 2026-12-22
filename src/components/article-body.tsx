import Link from "next/link";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { OutOfPocketChart } from "@/components/out-of-pocket-chart";

/** Placeholders an article can use on a line of their own. */
const embeds: Record<string, () => React.ReactNode> = {
  "{{chart}}": () => <OutOfPocketChart />,
};

const components: Components = {
  p({ node, children }) {
    const only = node?.children.length === 1 ? node.children[0] : undefined;
    if (only?.type === "text" && embeds[only.value.trim()]) {
      return embeds[only.value.trim()]();
    }
    return <p>{children}</p>;
  },
  a({ href = "", children }) {
    if (href.startsWith("/")) {
      return <Link href={href}>{children}</Link>;
    }
    if (href.startsWith("http")) {
      return (
        <a href={href} rel="noopener noreferrer" target="_blank">
          {children}
        </a>
      );
    }
    return <a href={href}>{children}</a>;
  },
  blockquote({ children }) {
    return <aside className="article-callout">{children}</aside>;
  },
  table({ children }) {
    return (
      <div className="article-table">
        <table>{children}</table>
      </div>
    );
  },
  input({ type }) {
    // Checklist items ("- [ ]") get a drawn box instead of a disabled form control.
    if (type === "checkbox") {
      return <span aria-hidden="true" className="article-checkbox" />;
    }
    return null;
  },
};

export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div className="article-prose">
      <Markdown components={components} remarkPlugins={[remarkGfm]}>
        {markdown}
      </Markdown>
    </div>
  );
}
