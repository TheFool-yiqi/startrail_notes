import NotesSidebar from "./components/NotesSidebar";
import MarkdownEditor from "./components/MarkdownEditor";
import MarkdownPreview from "./components/MarkdownPreview";
import Toolbar from "./components/Toolbar";
import { useNotesStore } from "./hooks/useNotesStore";

export default function App() {
  const {
    store,
    query,
    setQuery,
    activeNote,
    filteredNotes,
    savedAt,
    createNote,
    selectNote,
    deleteNote,
    updateActiveNote,
    toggleTheme,
    importMarkdown,
    exportMarkdown,
  } = useNotesStore();

  const isNight = store.theme === "night";

  return (
    <div className={isNight ? "dark" : ""}>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_28%),radial-gradient(circle_at_top_right,rgba(52,211,153,0.16),transparent_24%),linear-gradient(180deg,#fffaf0_0%,#f8f4ea_45%,#eef7f4_100%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.14),transparent_28%),linear-gradient(180deg,#020617_0%,#0f172a_50%,#111827_100%)]">
        <header className="border-b border-amber-200/50 bg-white/50 px-4 py-4 backdrop-blur dark:border-cyan-300/10 dark:bg-slate-950/40">
          <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-amber-900/70 dark:text-cyan-100/70">
              奇幻元素风 Markdown 笔记 · 本地优先 · 实时预览
            </p>
            <a
              href={import.meta.env.VITE_PORTFOLIO_URL ?? "/"}
              className="rounded-full border border-amber-200/80 px-3 py-1.5 text-sm text-amber-900 transition hover:border-emerald-400 hover:text-emerald-700 dark:border-cyan-300/20 dark:text-cyan-100 dark:hover:border-cyan-300 dark:hover:text-cyan-50"
            >
              返回作品集
            </a>
          </div>
        </header>

        <main className="mx-auto grid max-w-[1600px] gap-4 px-4 py-4 xl:grid-cols-[320px_minmax(0,1fr)] xl:gap-5">
          <NotesSidebar
            notes={filteredNotes}
            activeId={store.activeId}
            query={query}
            onQueryChange={setQuery}
            onCreateNote={createNote}
            onSelectNote={selectNote}
            onDeleteNote={deleteNote}
          />

          <section className="flex min-h-0 min-w-0 flex-col gap-4">
            <Toolbar
              note={activeNote}
              theme={store.theme}
              savedAt={savedAt}
              onTitleChange={(title) => updateActiveNote({ title })}
              onToggleTheme={toggleTheme}
              onImport={importMarkdown}
              onExport={() => exportMarkdown(activeNote)}
            />

            <div className="grid min-h-0 flex-1 gap-4 2xl:grid-cols-2">
              <MarkdownEditor
                value={activeNote.content}
                onChange={(content) => updateActiveNote({ content })}
              />
              <MarkdownPreview content={activeNote.content} theme={store.theme} />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
