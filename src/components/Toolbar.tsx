import { useRef } from "react";
import { Download, Moon, Sun, Upload } from "lucide-react";
import { countCharacters, countLines } from "../utils/markdown";
import { formatRelativeTime } from "../utils/time";
import type { Note, ThemeMode } from "../types/note";

interface ToolbarProps {
  note: Note;
  theme: ThemeMode;
  savedAt: number;
  onTitleChange: (title: string) => void;
  onToggleTheme: () => void;
  onImport: (file: File) => void;
  onExport: () => void;
}

export default function Toolbar({
  note,
  theme,
  savedAt,
  onTitleChange,
  onToggleTheme,
  onImport,
  onExport,
}: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="rounded-[1.75rem] border border-amber-200/70 bg-white/70 px-4 py-4 shadow-sm backdrop-blur dark:border-cyan-300/15 dark:bg-slate-950/60">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0 flex-1">
          <input
            value={note.title}
            onChange={(event) => onTitleChange(event.target.value)}
            className="w-full bg-transparent text-xl font-bold text-amber-950 outline-none dark:text-cyan-50"
            aria-label="笔记标题"
          />
          <p className="mt-1 text-xs text-amber-900/60 dark:text-cyan-100/60">
            已自动保存 · {formatRelativeTime(savedAt)} · {countCharacters(note.content)} 字 ·{" "}
            {countLines(note.content)} 行
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-200/80 bg-[#fffaf0] px-3 py-2 text-sm text-amber-950 transition hover:border-emerald-300 dark:border-cyan-300/20 dark:bg-slate-900/70 dark:text-cyan-50"
          >
            {theme === "day" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            {theme === "day" ? "星夜秘境" : "白昼璃光"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown,text/plain"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onImport(file);
              event.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl border border-amber-200/80 bg-[#fffaf0] px-3 py-2 text-sm text-amber-950 transition hover:border-emerald-300 dark:border-cyan-300/20 dark:bg-slate-900/70 dark:text-cyan-50"
          >
            <Upload className="h-4 w-4" />
            导入 Markdown
          </button>

          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 px-3 py-2 text-sm font-semibold text-amber-950 transition hover:brightness-105 dark:from-cyan-400 dark:via-blue-500 dark:to-emerald-400 dark:text-slate-950"
          >
            <Download className="h-4 w-4" />
            导出 Markdown
          </button>
        </div>
      </div>
    </div>
  );
}
