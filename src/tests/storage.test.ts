import { describe, expect, it } from "vitest";
import { normalizeStore } from "../data/defaultNotes";

describe("normalizeStore", () => {
  it("falls back to default notes when notes array is empty", () => {
    const store = normalizeStore({ notes: [], activeId: "missing" });
    expect(store.notes.length).toBeGreaterThan(0);
    expect(store.notes.some((note) => note.id === store.activeId)).toBe(true);
  });

  it("repairs missing fields on notes", () => {
    const store = normalizeStore({
      notes: [{ id: "a", title: "", content: undefined, updatedAt: undefined }],
      activeId: "a",
      theme: "night",
    });

    expect(store.notes[0]?.title).toBe("未命名笔记");
    expect(store.notes[0]?.content).toBe("");
    expect(store.theme).toBe("night");
  });
});
