import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneDark,
  prism,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { extractLanguage } from "../utils/language";
import type { ThemeMode } from "../types/note";

interface CodeBlockProps {
  children: React.ReactNode;
  className?: string;
  theme: ThemeMode;
}

export default function CodeBlock({ children, className, theme }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const language = extractLanguage(className);
  const code = String(children).replace(/\n$/, "");

  async function handleCopy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="group relative my-4 overflow-hidden rounded-2xl border border-amber-200/60 dark:border-cyan-300/15">
      <div className="flex items-center justify-between border-b border-amber-200/50 bg-amber-50/80 px-4 py-2 text-xs dark:border-cyan-300/10 dark:bg-slate-900/80">
        <span className="font-medium uppercase tracking-wider text-amber-800/70 dark:text-cyan-200/70">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-amber-900/70 transition hover:bg-white/70 dark:text-cyan-100/80 dark:hover:bg-slate-800"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "已复制" : "复制"}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={theme === "night" ? oneDark : prism}
        showLineNumbers
        wrapLongLines
        customStyle={{
          margin: 0,
          padding: "1rem",
          background: "transparent",
          fontSize: "0.875rem",
        }}
        lineNumberStyle={{
          minWidth: "2.5rem",
          paddingRight: "1rem",
          color: theme === "night" ? "#64748b" : "#b45309",
          userSelect: "none",
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
