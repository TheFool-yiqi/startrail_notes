import { describe, expect, it } from "vitest";
import { extractLanguage, normalizeLanguage } from "../utils/language";

describe("language utils", () => {
  it("normalizes common aliases", () => {
    expect(normalizeLanguage("js")).toBe("javascript");
    expect(normalizeLanguage("py")).toBe("python");
    expect(normalizeLanguage("sh")).toBe("bash");
  });

  it("extracts language from className", () => {
    expect(extractLanguage("language-typescript")).toBe("typescript");
    expect(extractLanguage(undefined)).toBe("text");
  });
});
