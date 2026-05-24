import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createEmptyNote,
  createDefaultStore,
  extractTitleFromContent,
} from "../data/defaultNotes";
import { filterNotesByTitle } from "../utils/markdown";
import { loadNotesStore, saveNotesStore } from "../utils/storage";
import type { Note, NotesStore, ThemeMode } from "../types/note";

export function useNotesStore() {
  const [store, setStore] = useState<NotesStore>(() => loadNotesStore());
  const [query, setQuery] = useState("");
  const [savedAt, setSavedAt] = useState<number>(() => Date.now());

  useEffect(() => {
    saveNotesStore(store);
    setSavedAt(Date.now());
  }, [store]);

  const activeNote = useMemo(
    () => store.notes.find((note) => note.id === store.activeId) ?? store.notes[0],
    [store.activeId, store.notes],
  );

  const filteredNotes = useMemo(
    () => filterNotesByTitle(store.notes, query),
    [store.notes, query],
  );

  const createNote = useCallback(() => {
    const note = createEmptyNote();
    setStore((current) => ({
      ...current,
      notes: [note, ...current.notes],
      activeId: note.id,
    }));
  }, []);

  const selectNote = useCallback((id: string) => {
    setStore((current) => ({ ...current, activeId: id }));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setStore((current) => {
      const notes = current.notes.filter((note) => note.id !== id);
      if (notes.length === 0) {
        const fallback = createDefaultStore();
        return fallback;
      }
      const activeId =
        current.activeId === id ? notes[0].id : current.activeId;
      return { ...current, notes, activeId };
    });
  }, []);

  const updateActiveNote = useCallback((patch: Partial<Pick<Note, "title" | "content">>) => {
    setStore((current) => ({
      ...current,
      notes: current.notes.map((note) => {
        if (note.id !== current.activeId) return note;
        const content = patch.content ?? note.content;
        const title =
          patch.title ??
          (patch.content !== undefined
            ? extractTitleFromContent(content, note.title)
            : note.title);
        return {
          ...note,
          ...patch,
          title,
          content,
          updatedAt: Date.now(),
        };
      }),
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setStore((current) => ({
      ...current,
      theme: current.theme === "day" ? "night" : "day",
    }));
  }, []);

  const importMarkdown = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? "");
      const baseName = file.name.replace(/\.(md|markdown|txt)$/i, "") || "导入的笔记";
      const note = createEmptyNote();
      note.title = baseName;
      note.content = content;
      note.updatedAt = Date.now();
      setStore((current) => ({
        ...current,
        notes: [note, ...current.notes],
        activeId: note.id,
      }));
    };
    reader.readAsText(file);
  }, []);

  const exportMarkdown = useCallback((note: Note) => {
    const blob = new Blob([note.content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${note.title || "note"}.md`;
    anchor.click();
    URL.revokeObjectURL(url);
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setStore((current) => ({ ...current, theme }));
  }, []);

  return {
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
    setTheme,
    importMarkdown,
    exportMarkdown,
  };
}
