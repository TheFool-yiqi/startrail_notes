# 星辉笔记 · Startrail Notes

面向学习场景的纯前端 Markdown 笔记 Web 应用。采用奇幻元素风视觉，支持笔记管理、实时预览、代码高亮与浏览器本地持久化，可作为 Agent 辅助开发的前端工程样例。

在线预览（与作品集同域部署）：`/startrail-notes/`  
作品集仓库：[TheFool-yiqi/developerprofiles](https://github.com/TheFool-yiqi/developerprofiles)

---

## 功能概览

| 模块 | 能力 |
|------|------|
| 笔记管理 | 创建、切换、删除、按标题搜索 |
| Markdown | 左写右看、GFM（表格、任务列表等） |
| 代码高亮 | JavaScript / Python / Java 等多语言，行号 + 复制 |
| 本地存储 | LocalStorage 自动保存（主题、选中笔记） |
| 导入导出 | `.md` / `.markdown` / 纯文本导入，当前笔记导出 |
| 主题 | 白昼璃光（浅色）/ 星夜秘境（深色） |
| 响应式 | 大屏侧栏 + 双栏编辑预览，小屏单列堆叠 |

当前版本**不包含**后端、登录、云同步与 IndexedDB。

---

## 技术栈

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- react-markdown + remark-gfm
- react-syntax-highlighter（Prism）
- lucide-react
- Vitest

---

## 本地运行

```bash
npm install
npm run dev
```

开发地址：**http://127.0.0.1:3002/**

与作品集联调时，在 `developerprofiles` 的 `.env.development` 中已配置：

```bash
VITE_STARTRAIL_NOTES_URL=http://127.0.0.1:3002/
```

---

## 常用命令

```bash
npm run dev              # 本地开发（base: /）
npm run build            # 独立部署构建
npm run build:portfolio  # 作品集子路径构建（base: /startrail-notes/）
npm run preview          # 预览构建产物
npm run test             # Vitest 单元测试
npm run lint             # ESLint
```

---

## 与作品集集成部署

本仓库作为 [developerprofiles](https://github.com/TheFool-yiqi/developerprofiles) 的**第三个项目**，通过一次 Webify 构建同域发布：

```text
developerprofiles  npm run build:site
    ├── dist/                    ← 作品集（/）
    ├── dist/student-ddl/        ← 项目 2
    └── dist/startrail-notes/    ← 本项目
```

构建脚本会优先使用本地 sibling 目录 `../startrail_notes`；若不存在则从 GitHub 克隆本仓库。

### 环境变量

| 模式 | 文件 | 说明 |
|------|------|------|
| 开发 | `.env.development` | `VITE_BASE=/`，`VITE_PORTFOLIO_URL` 指向作品集 |
| 作品集 | `.env.portfolio` | `VITE_BASE=/startrail-notes/`，`VITE_PORTFOLIO_URL=/` |

页头「返回作品集」链接由 `VITE_PORTFOLIO_URL` 控制。

详细说明见作品集文档：[docs/PROJECT-LINKS.md](https://github.com/TheFool-yiqi/developerprofiles/blob/master/docs/PROJECT-LINKS.md) · [docs/STARTRAIL-NOTES-PLAN.md](https://github.com/TheFool-yiqi/developerprofiles/blob/master/docs/STARTRAIL-NOTES-PLAN.md)

---

## 项目结构

```text
src/
├── App.tsx                 # 布局与全局编排
├── components/
│   ├── NotesSidebar.tsx    # 侧栏：搜索、列表、创建
│   ├── NoteListItem.tsx
│   ├── MarkdownEditor.tsx
│   ├── MarkdownPreview.tsx
│   ├── CodeBlock.tsx
│   └── Toolbar.tsx         # 标题、主题、导入导出
├── hooks/
│   └── useNotesStore.ts    # 状态与 LocalStorage 同步
├── utils/
│   ├── storage.ts
│   ├── markdown.ts
│   ├── time.ts
│   └── language.ts
├── data/
│   └── defaultNotes.ts     # 默认示例笔记
└── tests/
```

LocalStorage Key：`startrail-markdown-notes-v1`

---

## 视觉与合规

- 风格：奇幻开放世界 RPG **灵感**（羊皮纸、星辉、元素渐变）
- **不使用**任何受版权保护的游戏官方角色、Logo 或素材
- Markdown 渲染不启用原始 HTML，代码块仅展示不执行

---

## 许可证

个人作品集子项目，源码随仓库公开。如需另行授权请通过作品集联系方式沟通。
