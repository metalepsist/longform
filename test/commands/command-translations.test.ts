import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Command } from "obsidian";
import { addCommands } from "src/commands";
import type LongformPlugin from "src/main";
import { t } from "src/i18n";

// Both extend Obsidian classes that only exist inside the app.
vi.mock("../../src/commands/helpers", () => ({}));
vi.mock("src/view/explorer/ExplorerPane", () => ({}));

// Hotkeys are saved by id.
const IDS = [
  "longform-compile-current",
  "longform-compile-selection",
  "longform-focus-current-draft",
  "longform-focus-new-scene-field",
  "longform-indent-scene",
  "longform-insert-multi-scene",
  "longform-insert-single-scene",
  "longform-jump-to-project",
  "longform-jump-to-scene",
  "longform-next-scene",
  "longform-next-scene-at-level",
  "longform-previous-scene",
  "longform-previous-scene-at-level",
  "longform-reveal-project-folder",
  "longform-show-view",
  "longform-start-new-session",
  "longform-unindent-scene",
];

describe("Command translations", () => {
  let locale: string;
  beforeEach(() => {
    vi.stubGlobal("window", { moment: { locale: () => locale } });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const commands = () => {
    const added: Command[] = [];
    addCommands({
      addCommand: (c: Command) => added.push(c),
    } as unknown as LongformPlugin);
    return added;
  };

  it.each(["en", "ko"])("keeps ids, with a distinct name each, in %s", (l) => {
    locale = l;
    const added = commands();
    expect(added.map((c) => c.id).sort()).toEqual(IDS);
    expect(new Set(added.map((c) => c.name)).size).toEqual(IDS.length);
    for (const c of added) {
      expect(/[가-힣]/.test(c.name)).toEqual(l === "ko");
    }
  });

  it("names the session command as the settings text does", () => {
    locale = "ko";
    const { name } = commands().find(
      (c) => c.id === "longform-start-new-session"
    );
    expect(t("startNewSessionEachDayDesc")).toContain(`'Longform: ${name}'`);
  });
});
