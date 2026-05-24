import type { Components } from "react-markdown";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CodeBlock from "./CodeBlock";
import type { ThemeMode } from "../types/note";

interface MarkdownPreviewProps {
  content: string;
  theme: ThemeMode;
}

export default function MarkdownPreview({ content, theme }: MarkdownPreviewProps) {
  const components: Components = {
    h1: ({ children }) => (
      <h1 className="mb-4 border-b border-amber-200/70 pb-3 text-3xl font-bold text-amber-950 dark:border-cyan-300/20 dark:text-cyan-50">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mb-3 mt-8 text-2xl font-semibold text-amber-950 dark:text-cyan-50">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mb-2 mt-6 text-xl font-semibold text-amber-900 dark:text-cyan-100">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="my-3 leading-7 text-amber-950/90 dark:text-cyan-50/90">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="my-3 list-disc space-y-2 pl-6 text-amber-950/90 dark:text-cyan-50/90">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-3 list-decimal space-y-2 pl-6 text-amber-950/90 dark:text-cyan-50/90">
        {children}
      </ol>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-4 rounded-2xl border-l-4 border-emerald-400/80 bg-emerald-50/70 px-4 py-3 italic text-emerald-950/80 dark:border-cyan-400/60 dark:bg-cyan-950/30 dark:text-cyan-100/80">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="my-4 overflow-x-auto rounded-2xl border border-amber-200/70 dark:border-cyan-300/15">
        <table className="min-w-full text-left text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-b border-amber-200/70 bg-amber-50/80 px-4 py-2 font-semibold dark:border-cyan-300/15 dark:bg-slate-900/70">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-b border-amber-100/80 px-4 py-2 dark:border-cyan-300/10">
        {children}
      </td>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="font-medium text-emerald-700 underline decoration-emerald-400/60 underline-offset-4 dark:text-cyan-300"
      >
        {children}
      </a>
    ),
    pre: ({ children }) => <>{children}</>,
    code: ({ className, children }) => {
      const isBlock = Boolean(className);
      if (isBlock) {
        return (
          <CodeBlock className={className} theme={theme}>
            {children}
          </CodeBlock>
        );
      }
      return (
        <code className="rounded-md bg-amber-100/80 px-1.5 py-0.5 font-mono text-sm text-amber-900 dark:bg-slate-800 dark:text-cyan-200">
          {children}
        </code>
      );
    },
  };

  return (
    <div className="flex min-h-[560px] flex-1 flex-col rounded-[1.5rem] border border-amber-200/70 bg-white/75 dark:border-cyan-300/15 dark:bg-slate-950/50">
      <div className="border-b border-amber-200/60 px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] text-amber-800/70 dark:border-cyan-300/10 dark:text-cyan-200/60">
        实时预览区
      </div>
      <div className="min-h-[520px] flex-1 overflow-y-auto px-5 py-4">
        <Markdown remarkPlugins={[remarkGfm]} components={components}>
          {content}
        </Markdown>
      </div>
    </div>
  );
}
