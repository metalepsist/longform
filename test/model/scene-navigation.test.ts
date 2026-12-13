import { describe, expect, it, vi } from "vitest";
import type { Vault } from "obsidian";
import { scenePathForLocation } from "src/model/scene-navigation";
import type { IndentedScene, MultipleSceneDraft } from "src/model/types";

vi.mock("obsidian", () => ({ normalizePath: (path: string) => path }));

const vault = {
  getAbstractFileByPath: () => ({ parent: { path: "Novel" } }),
} as unknown as Vault;

function go(
  position: "next" | "previous",
  maintainIndent: boolean,
  from: string,
  scenes: IndentedScene[]
): string | null {
  const draft: MultipleSceneDraft = {
    format: "scenes",
    title: "Novel",
    titleInFrontmatter: true,
    draftTitle: null,
    vaultPath: "Novel/Index.md",
    workflow: null,
    sceneFolder: "Scenes",
    scenes,
    ignoredFiles: null,
    unknownFiles: [],
    sceneTemplate: null,
  };
  const path = scenePathForLocation(
    { position, maintainIndent },
    `Novel/Scenes/${from}.md`,
    [draft],
    vault
  );
  return path && path.replace("Novel/Scenes/", "").replace(".md", "");
}

const scene = (title: string, indent: number): IndentedScene => ({
  title,
  indent,
});

const flat = ["A", "B", "C", "D"].map((title) => scene(title, 0));

const nested = [
  scene("One", 0),
  scene("One-a", 1),
  scene("One-b", 1),
  scene("One-b-i", 2),
  scene("Two", 0),
  scene("Two-a", 1),
  scene("Three", 0),
];

describe("scenePathForLocation", () => {
  describe("previous at indent", () => {
    it("goes to the nearest of several candidates", () => {
      expect(go("previous", true, "D", flat)).toEqual("C");
      expect(go("previous", true, "C", flat)).toEqual("B");
      expect(go("previous", true, "B", flat)).toEqual("A");
    });

    it("skips nested scenes in between", () => {
      expect(go("previous", true, "Three", nested)).toEqual("Two");
      expect(go("previous", true, "Two", nested)).toEqual("One");
    });

    it("crosses a parent boundary, as next does", () => {
      expect(go("previous", true, "Two-a", nested)).toEqual("One-b");
      expect(go("next", true, "One-b", nested)).toEqual("Two-a");
    });

    it("returns null without a candidate", () => {
      expect(go("previous", true, "One-a", nested)).toBeNull();
      expect(go("previous", true, "One-b-i", nested)).toBeNull();
    });

    it("returns null for the first scene", () => {
      expect(go("previous", true, "One", nested)).toBeNull();
    });

    it("leaves the scene order untouched", () => {
      const scenes = [...nested];
      go("previous", true, "Three", scenes);
      expect(scenes).toEqual(nested);
    });
  });

  it("next at indent goes to the nearest following scene", () => {
    expect(go("next", true, "A", flat)).toEqual("B");
    expect(go("next", true, "One", nested)).toEqual("Two");
    expect(go("next", true, "One-a", nested)).toEqual("One-b");
    expect(go("next", true, "Two-a", nested)).toBeNull();
    expect(go("next", true, "Three", nested)).toBeNull();
  });

  it("plain previous and next ignore indent", () => {
    const titles = nested.map((s) => s.title);
    expect(titles.map((s) => go("previous", false, s, nested))).toEqual([
      null,
      ...titles.slice(0, -1),
    ]);
    expect(titles.map((s) => go("next", false, s, nested))).toEqual([
      ...titles.slice(1),
      null,
    ]);
  });
});
