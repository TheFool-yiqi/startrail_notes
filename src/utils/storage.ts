import {
  createDefaultStore,
  normalizeStore,
  STORAGE_KEY,
} from "../data/defaultNotes";
import type { NotesStore } from "../types/note";

export function loadNotesStore(): NotesStore {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return normalizeStore(JSON.parse(saved) as Partial<NotesStore>);
    }
  } catch {
    // Fallback to default notes when local data is corrupted.
  }
  return createDefaultStore();
}

export function saveNotesStore(store: NotesStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}
