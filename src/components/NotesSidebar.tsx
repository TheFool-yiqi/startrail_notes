import { Plus, Search, Sparkles } from "lucide-react";
import type { Note } from "../types/note";
import NoteListItem from "./NoteListItem";

interface NotesSidebarProps {
  notes: Note[];
  activeId: string;
  query: string;
  onQueryChange: (value: string) => void;
  onCreateNote: () => void;
  onSelectNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function NotesSidebar({
  notes,
  activeId,
  query,
  onQueryChange,
  onCreateNote,
  onSelectNote,
  onDeleteNote,
}: NotesSidebarProps) {
  return (
    <aside className="flex h-full min-h-0 flex-col rounded-[1.75rem] border border-amber-200/70 bg-[#fffaf0]/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur dark:border-cyan-300/20 dark:bg-slate-950/70">
      <div className="mb-5">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 via-emerald-300 to-cyan-300 text-amber-950 shadow-lg dark:from-cyan-400 dark:via-blue-500 dark:to-emerald-400 dark:text-slate-950">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-amber-950 dark:text-cyan-50">
              星辉笔记
            </h1>
            <p className="text-xs text-amber-900/65 dark:text-cyan-100/60">
              冒险者手札 · Markdown 学习笔记
            </p>
          </div>
        </div>
      </div>

      <label className="relative mb-3 block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-700/50 dark:text-cyan-200/50" />
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="按标题搜索笔记"
          className="w-full rounded-xl border border-amber-200/80 bg-white/80 py-2.5 pl-10 pr-3 text-sm text-amber-950 outline-none transition focus:border-emerald-400 dark:border-cyan-400/20 dark:bg-slate-900/70 dark:text-cyan-50 dark:focus:border-cyan-300"
        />
      </label>

      <button
        type="button"
        onClick={onCreateNote}
        className="mb-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 px-4 py-2.5 text-sm font-semibold text-amber-950 shadow-lg transition hover:brightness-105 dark:from-cyan-400 dark:via-blue-500 dark:to-emerald-400 dark:text-slate-950"
      >
        <Plus className="h-4 w-4" />
        创建新笔记
      </button>

      <div className="min-h-0 flex-1 overflow-y-auto pr-1">
        {notes.length === 0 ? (
          <p className="rounded-xl border border-dashed border-amber-200/80 px-3 py-6 text-center text-sm text-amber-900/60 dark:border-cyan-400/20 dark:text-cyan-100/60">
            没有找到匹配的笔记，试试其他关键词。
          </p>
        ) : (
          <ul className="space-y-2">
            {notes.map((note) => (
              <li key={note.id}>
                <NoteListItem
                  note={note}
                  active={note.id === activeId}
                  onSelect={onSelectNote}
                  onDelete={onDeleteNote}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
