import type { Note, NotesStore } from "../types/note";

export const STORAGE_KEY = "startrail-markdown-notes-v1";

export const DEFAULT_NOTE_TEMPLATE = `# 新的冒险笔记

> ✦ 在这里记录今天收集到的知识素材。

## 课堂重点

-

## 代码示例

\`\`\`javascript
console.log('Start a new note quest');
\`\`\`

## 待完成

- [ ] 整理笔记
- [ ] 复习重点
`;

function createNote(
  title: string,
  content: string,
  updatedAt = Date.now(),
): Note {
  return {
    id: `note-${updatedAt}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    content,
    updatedAt,
  };
}

export function createEmptyNote(): Note {
  const now = Date.now();
  return createNote("新的冒险笔记", DEFAULT_NOTE_TEMPLATE, now);
}

export function createDefaultStore(): NotesStore {
  const welcome = createNote(
    "冒险者手札 · 入门指南",
    `# 冒险者手札 · 入门指南

> ✦ 星辉笔记 — 在浏览器中记录 Markdown 学习笔记，数据保存在本地。

## 你可以尝试

- 左侧 **创建新笔记** 开启新的学习章节
- 右侧编辑 Markdown，预览区实时渲染
- 使用 \` \`\`\`javascript \`\`\` \` 体验代码高亮
- 切换 **白昼璃光 / 星夜秘境** 主题

## 示例代码

\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}!"
\`\`\`

## 任务清单

- [x] 打开应用
- [ ] 创建第一篇笔记
- [ ] 导入或导出 Markdown
`,
  );

  return {
    activeId: welcome.id,
    theme: "day",
    notes: [welcome],
  };
}

export function normalizeNote(raw: Partial<Note>): Note {
  const now = Date.now();
  return {
    id: raw.id || `note-${now}`,
    title: raw.title || "未命名笔记",
    content: raw.content ?? "",
    updatedAt: raw.updatedAt ?? now,
  };
}

export function normalizeStore(raw: Partial<NotesStore>): NotesStore {
  const fallback = createDefaultStore();
  const notes = Array.isArray(raw.notes)
    ? raw.notes.map((note) => normalizeNote(note))
    : fallback.notes;

  const safeNotes = notes.length > 0 ? notes : fallback.notes;
  const activeId =
    raw.activeId && safeNotes.some((n) => n.id === raw.activeId)
      ? raw.activeId
      : safeNotes[0].id;

  return {
    activeId,
    theme: raw.theme === "night" ? "night" : "day",
    notes: safeNotes,
  };
}

export function extractTitleFromContent(content: string, fallback: string) {
  const match = content.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() || fallback;
}
