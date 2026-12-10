import type { ReactNode } from "react";
import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { headingId } from "@/lib/posts";

function plain(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plain).join("");
  if (node && typeof node === "object" && "props" in node) {
    return plain((node as { props: { children?: ReactNode } }).props.children);
  }
  return "";
}

const components: Components = {
  h2: ({ children }) => {
    const id = headingId(plain(children));
    return (
      <h2 id={id} className="mt-12 scroll-mt-28 font-display text-3xl font-semibold tracking-[-0.03em]">
        <a href={`#${id}`}>{children}</a>
      </h2>
    );
  },
  h3: ({ children }) => {
    const id = headingId(plain(children));
    return (
      <h3 id={id} className="mt-8 scroll-mt-28 font-display text-2xl font-semibold tracking-[-0.03em]">
        <a href={`#${id}`}>{children}</a>
      </h3>
    );
  },
  p: ({ children }) => <p className="mt-5 text-[17.5px] leading-[1.75]">{children}</p>,
  ul: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-5 text-[17.5px] leading-[1.75]">{children}</ul>,
  ol: ({ children }) => <ol className="mt-5 list-decimal space-y-3 pl-5 text-[17.5px] leading-[1.75]">{children}</ol>,
  a: ({ href, children }) => (
    <a href={href} className="text-coral underline decoration-coral/40 underline-offset-4">
      {children}
    </a>
  ),
  strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="mt-6 border-l-2 border-coral bg-card px-4 py-3 text-muted">{children}</blockquote>
  ),
  pre: ({ children }) => (
    <pre className="mt-6 overflow-x-auto rounded-xl border border-line bg-[#0b1220] p-4 font-mono text-sm leading-relaxed text-[#f4f0e8]">
      {children}
    </pre>
  ),
  code: ({ className, children }) => (
    <code className={className ? "font-mono" : "rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-[0.9em]"}>
      {children}
    </code>
  ),
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => <th className="border-b border-line bg-card px-3 py-2 font-mono text-[11px] uppercase">{children}</th>,
  td: ({ children }) => <td className="border-b border-line px-3 py-2">{children}</td>,
};

export function ArticleBody({ markdown }: { markdown: string }) {
  return (
    <div id="article-body" className="max-w-[70ch]">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
