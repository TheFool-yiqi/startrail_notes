import type { Note } from "../types/note";
import { formatRelativeTime } from "../utils/time";
import { Sparkles, Trash2 } from "lucide-react";

interface NoteListItemProps {
  note: Note;
  active: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function NoteListItem({
  note,
  active,
  onSelect,
  onDelete,
}: NoteListItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(note.id)}
      className={`group flex w-full items-start gap-3 rounded-2xl border px-3 py-3 text-left transition ${
        active
          ? "border-amber-300/80 bg-amber-50/90 shadow-[0_0_24px_rgba(251,191,36,0.18)] dark:border-cyan-300/40 dark:bg-cyan-950/40 dark:shadow-[0_0_24px_rgba(34,211,238,0.12)]"
          : "border-transparent bg-white/50 hover:border-amber-200/70 hover:bg-white/80 dark:bg-slate-900/40 dark:hover:border-cyan-400/20 dark:hover:bg-slate-900/70"
      }`}
    >
      <span
        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
          active
            ? "bg-gradient-to-br from-amber-300 to-emerald-300 text-amber-950 dark:from-cyan-400 dark:to-blue-500 dark:text-slate-950"
            : "bg-amber-100/80 text-amber-700 dark:bg-slate-800 dark:text-cyan-200"
        }`}
      >
        <Sparkles className="h-4 w-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-amber-950 dark:text-cyan-50">
          {note.title}
        </span>
        <span className="mt-1 block text-xs text-amber-900/60 dark:text-cyan-100/60">
          {formatRelativeTime(note.updatedAt)}
        </span>
      </span>
      <span
        role="button"
        tabIndex={0}
        aria-label={`删除 ${note.title}`}
        onClick={(event) => {
          event.stopPropagation();
          onDelete(note.id);
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            event.stopPropagation();
            onDelete(note.id);
          }
        }}
        className="rounded-lg p-1.5 text-rose-500/70 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 group-hover:opacity-100 dark:hover:bg-rose-950/40 dark:hover:text-rose-300"
      >
        <Trash2 className="h-4 w-4" />
      </span>
    </button>
  );
}
