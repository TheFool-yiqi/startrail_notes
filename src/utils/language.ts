const LANGUAGE_ALIASES: Record<string, string> = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  python3: "python",
  java: "java",
  sh: "bash",
  shell: "bash",
  cpp: "cpp",
  cplusplus: "cpp",
  cs: "csharp",
  csharp: "csharp",
};

export function normalizeLanguage(language: string) {
  const key = language.trim().toLowerCase();
  return LANGUAGE_ALIASES[key] || key || "text";
}

export function extractLanguage(className?: string) {
  const rawLanguage = className?.startsWith("language-")
    ? className.slice("language-".length)
    : "";
  return normalizeLanguage(rawLanguage);
}
