import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import Link from "next/link";
import type { Components } from "react-markdown";

const components: Components = {
  h2: ({ children, id }) => (
    <h2
      id={id}
      className="group scroll-mt-28 pt-10 text-2xl font-bold tracking-tight text-foreground first:pt-0"
    >
      <span className="mb-3 block h-1 w-10 rounded-full bg-primary" aria-hidden="true" />
      {children}
    </h2>
  ),
  h3: ({ children, id }) => (
    <h3 id={id} className="scroll-mt-28 pt-8 text-lg font-bold text-foreground">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{children}</p>
  ),
  ul: ({ children }) => <ul className="mt-5 space-y-3">{children}</ul>,
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-3 pl-5 text-lg leading-relaxed text-muted-foreground">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="flex items-start gap-3 text-lg leading-relaxed text-muted-foreground">
      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
    </li>
  ),
  a: ({ href, children }) => (
    <Link
      href={href ?? "#"}
      className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
    >
      {children}
    </Link>
  ),
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="mt-6 rounded-r-lg border-l-2 border-primary bg-card py-3 pl-5 pr-4 italic text-foreground">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-card px-1.5 py-0.5 text-base text-primary">{children}</code>
  ),
  hr: () => <hr className="my-10 border-border" />,
};

export default function ArticleContent({ content }: { content: string }) {
  return (
    <div className="[&>p:first-of-type]:text-xl [&>p:first-of-type]:text-foreground/90">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug]} components={components}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
