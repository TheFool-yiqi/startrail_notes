export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

export interface NotesStore {
  activeId: string;
  theme: "day" | "night";
  notes: Note[];
}

export type ThemeMode = NotesStore["theme"];
