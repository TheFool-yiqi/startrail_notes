interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export default function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return (
    <div className="flex min-h-[560px] flex-1 flex-col rounded-[1.5rem] border border-amber-200/70 bg-[#fffaf0]/90 dark:border-cyan-300/15 dark:bg-slate-950/60">
      <div className="border-b border-amber-200/60 px-4 py-3 text-xs font-medium uppercase tracking-[0.2em] text-amber-800/70 dark:border-cyan-300/10 dark:text-cyan-200/60">
        Markdown 编辑区
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
        className="min-h-[520px] flex-1 resize-none bg-transparent px-4 py-4 font-mono text-sm leading-7 text-amber-950 outline-none dark:text-cyan-50"
        placeholder="在此书写 Markdown…"
      />
    </div>
  );
}
