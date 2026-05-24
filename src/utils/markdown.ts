import type { Note } from "../types/note";

export function filterNotesByTitle(notes: Note[], query: string): Note[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return notes;
  return notes.filter((note) => note.title.toLowerCase().includes(trimmed));
}

export function countLines(text: string) {
  if (!text) return 0;
  return text.split("\n").length;
}

export function countCharacters(text: string) {
  return text.length;
}
