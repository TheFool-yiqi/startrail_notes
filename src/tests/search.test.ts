import { describe, expect, it } from "vitest";
import { filterNotesByTitle } from "../utils/markdown";

describe("filterNotesByTitle", () => {
  const notes = [
    { id: "1", title: "JavaScript 基础", content: "", updatedAt: 0 },
    { id: "2", title: "Python 实验", content: "", updatedAt: 0 },
    { id: "3", title: "算法复习", content: "", updatedAt: 0 },
  ];

  it("returns all notes when query is empty", () => {
    expect(filterNotesByTitle(notes, "")).toHaveLength(3);
    expect(filterNotesByTitle(notes, "   ")).toHaveLength(3);
  });

  it("filters by title case-insensitively", () => {
    expect(filterNotesByTitle(notes, "python")).toHaveLength(1);
    expect(filterNotesByTitle(notes, "JAVA")).toHaveLength(1);
  });

  it("returns empty list when nothing matches", () => {
    expect(filterNotesByTitle(notes, "rust")).toHaveLength(0);
  });
});
