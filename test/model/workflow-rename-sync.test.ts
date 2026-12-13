import { TFile, type App, type CachedMetadata } from "obsidian";
import { get } from "svelte/store";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { Workflow } from "src/compile/steps/abstract-compile-step";
import {
  withWorkflowLinked,
  withWorkflowNamed,
} from "src/compile/workflow-names";
import { DEFAULT_SETTINGS } from "src/model/types";
// Relative, like the sync's own import: Vitest would load "src/model/stores" separately.
import { StoreVaultSync } from "../../src/model/store-vault-sync";
import { drafts, pluginSettings, workflows } from "../../src/model/stores";

type Frontmatter = Record<string, any>;
type Note = { file: TFile; frontmatter: Frontmatter; body: string };

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value));
const settle = () => new Promise((resolve) => setTimeout(resolve, 30));

function notesNamed(contents: Record<string, Frontmatter>) {
  const notes: Record<string, Note> = {};
  for (const [path, frontmatter] of Object.entries(contents)) {
    const file = new (TFile as any)() as TFile;
    file.path = path;
    file.name = path.split("/").pop();
    file.parent = { path: path.split("/").slice(0, -1).join("/") } as any;
    notes[path] = { file, frontmatter, body: `Body of ${path}` };
  }
  return notes;
}

const single = (title: string, workflow?: string): Frontmatter => ({
  longform: { format: "single", title, ...(workflow ? { workflow } : {}) },
});

const contents = (): Record<string, Frontmatter> => ({
  "Novel/Index.md": {
    aliases: ["The novel"],
    longform: {
      format: "scenes",
      title: "Novel",
      draftTitle: "First",
      workflow: "A",
      sceneFolder: "Scenes",
      scenes: ["One", ["Two"]],
      sceneTemplate: "Template.md",
      ignoredFiles: ["Notes*"],
    },
    status: "draft",
  },
  "Novel/Second.md": { ...single("Novel", "A"), tags: ["keep"] },
  "Story.md": single("Story", "A"),
  "Other.md": single("Other", "B"),
  "None.md": single("None"),
  "Novel/Scenes/One.md": { pov: "Anna" },
  "Novel/Scenes/Two.md": {},
});

describe("Renaming a workflow that several drafts use", () => {
  let notes: Record<string, Note>;
  let writes: string[];
  let sync: StoreVaultSync;

  // Obsidian reports a metadata change some time after a note's contents change.
  const changed = (note: Note) =>
    sync.fileMetadataChanged(note.file, "", {
      frontmatter: clone(note.frontmatter),
    } as unknown as CachedMetadata);

  const name = (value: string, renaming: string | null) => {
    const named = withWorkflowNamed(get(workflows), value, renaming);
    if (!named || named === get(workflows)) return;
    workflows.set(named);
    drafts.set(
      withWorkflowLinked(
        get(drafts),
        get(drafts).findIndex((d) => d.vaultPath === "Novel/Index.md"),
        value,
        renaming
      )
    );
  };

  beforeEach(async () => {
    // Obsidian adds this to arrays.
    (Array.prototype as any).contains = Array.prototype.includes;

    notes = notesNamed(contents());
    writes = [];
    const app = {
      vault: {
        getMarkdownFiles: () => Object.values(notes).map((n) => n.file),
        getAbstractFileByPath: (path: string) => notes[path]?.file ?? null,
        adapter: {
          exists: async (path: string) => path === "Novel/Scenes",
          list: async () => ({
            files: ["Novel/Scenes/One.md", "Novel/Scenes/Two.md"],
          }),
        },
      },
      metadataCache: {
        getFileCache: (file: TFile) => ({
          frontmatter: clone(notes[file.path].frontmatter),
        }),
      },
      fileManager: {
        processFrontMatter: async (
          file: TFile,
          edit: (frontmatter: Frontmatter) => void
        ) => {
          await Promise.resolve();
          const note = notes[file.path];
          const before = JSON.stringify(note.frontmatter);
          edit(note.frontmatter);
          writes.push(file.path);
          // Every note written must already have a workflow to point at.
          const workflow = note.frontmatter.longform?.workflow;
          if (workflow) expect(get(workflows)).toHaveProperty([workflow]);
          if (JSON.stringify(note.frontmatter) !== before) {
            setTimeout(() => changed(note), 1);
          }
        },
      },
    } as unknown as App;

    pluginSettings.set({ ...DEFAULT_SETTINGS });
    const workflow = (name: string): Workflow => ({
      name,
      description: "",
      steps: [],
    });
    workflows.set({ A: workflow("A"), B: workflow("B") });

    // The plugin discovers drafts twice as it starts.
    sync = new StoreVaultSync(app);
    await sync.initialize();
    await sync.discoverDrafts();
  });

  afterEach(() => {
    sync.destroy();
    drafts.set([]);
    delete (Array.prototype as any).contains;
  });

  const frontmatters = () => {
    const result: Record<string, Frontmatter> = {};
    for (const path of Object.keys(notes)) {
      result[path] = notes[path].frontmatter;
    }
    return result;
  };

  it("writes each linked draft once and changes only its workflow", async () => {
    name("C", "A");
    await settle();

    expect(writes).toEqual(["Novel/Index.md", "Novel/Second.md", "Story.md"]);
    const expected = contents();
    for (const path of writes) expected[path].longform.workflow = "C";
    expect(frontmatters()).toEqual(expected);
  });

  it("still notices edits made to the notes afterwards", async () => {
    name("C", "A");
    await settle();

    for (const path of ["Novel/Index.md", "Novel/Second.md", "Story.md"]) {
      notes[path].frontmatter.longform.workflow = "B";
      await changed(notes[path]);
      expect(get(drafts).find((d) => d.vaultPath === path).workflow).toBe("B");
    }
  });

  it("writes only the current draft for a new workflow", async () => {
    name("C", null);
    await settle();

    expect(writes).toEqual(["Novel/Index.md"]);
    expect(notes["Story.md"].frontmatter.longform.workflow).toBe("A");
  });

  it("writes nothing for an unchanged or a taken name", async () => {
    name("A", "A");
    name("B", "A");
    name("B", null);
    await settle();

    expect(writes).toEqual([]);
    expect(frontmatters()).toEqual(contents());
    expect(Object.keys(get(workflows))).toEqual(["A", "B"]);
  });

  it("writes nothing when the workflow to rename is missing", async () => {
    const { B } = get(workflows);
    workflows.set({ B });
    name("C", "A");
    await settle();

    expect(writes).toEqual([]);
    expect(frontmatters()).toEqual(contents());
    expect(get(workflows)).toEqual({ B });
  });
});
