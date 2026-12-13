import { flatMap, fromPairs } from "lodash";
import { get } from "svelte/store";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { deserializeWorkflow, serializeWorkflow } from "src/compile/serialization";
import { BUILTIN_STEPS } from "src/compile/steps";
import {
  CompileStepKind,
  makeBuiltinStep,
  PLACEHOLDER_MISSING_STEP,
} from "src/compile/steps/abstract-compile-step";
import { localizeStep } from "src/compile/steps/localize-step";
import { compileStepTranslations } from "src/i18n/compile-steps";
import { userScriptSteps, workflows } from "src/model/stores";
import { UserScriptObserver } from "src/model/user-script-observer";

// Upstream's English text. If a merge changes it, update the Korean to match.
const ENGLISH: Record<string, string[]> = {
  "add-frontmatter": [
    "Add Frontmatter",
    "Add YAML frontmatter to your manuscript",
    "Frontmatter",
    "YAML to be added to your manuscript's frontmatter.",
  ],
  "concatenate-text": [
    "Concatenate Text",
    "Combines all scenes together in order into a manuscript.",
    "Separator",
    "Text to put between joined scenes.",
  ],
  "prepend-title": [
    "Prepend Title",
    "Prepends the scene title to the scene text.",
    "Title Format",
    "Format of title. $1 will be replaced with title. $2, if present, will be replaced with scene number. Wrapping text in $3{} will repeat that text a number of times equal to the scene’s indentation level plus one—e.g., $3{#} for unindented scenes becomes “#”.",
    "Separator",
    "Text to put between title and scene text.",
  ],
  "remove-comments": [
    "Remove Comments",
    "Removes markdown and/or html comments.",
    "Remove Markdown Comments",
    "Remove markdown-style comments (%% text %%)",
    "Remove HTML Comments",
    "Remove HTML-style comments (<!-- text -->)",
  ],
  "remove-links": [
    "Remove Links",
    "Removes wiki and/or external links.",
    "Remove Wikilinks",
    "Remove brackets from [[wikilinks]].",
    "Remove External Links",
    "Remove external links, leaving only the anchor text.",
  ],
  "remove-strikethroughs": [
    "Remove Strikethroughs",
    "Removes struck-through ~~text~~.",
  ],
  "remove-tasks": [
    "Remove Checkboxes",
    "Removes Markdown checkboxes and task list items.",
  ],
  "strip-frontmatter": [
    "Strip Frontmatter",
    "Removes the YAML frontmatter section from the scene or manuscript.",
  ],
  "write-to-note": [
    "Save as Note",
    "Saves your manuscript as a note in your vault.",
    "Output path",
    "Path for the created manuscript note. Paths starting with '/' are relative to your vault root; otherwise relative to your project. $1 will be replaced with your project's title.",
    "Open Compiled Manuscript",
    "If checked, open the compiled manuscript in a new pane.",
  ],
};

// Option IDs and defaults, which are saved in workflows or reach the output.
const DEFAULTS: Record<string, Record<string, unknown>> = {
  "add-frontmatter": { frontmatter: "" },
  "concatenate-text": { separator: "\n\n" },
  "prepend-title": { format: "$1", separator: "\n\n" },
  "remove-comments": {
    "remove-markdown-comments": true,
    "remove-html-comments": true,
  },
  "remove-links": { "remove-wikilinks": true, "remove-external-links": true },
  "remove-strikethroughs": {},
  "remove-tasks": {},
  "strip-frontmatter": {},
  "write-to-note": { target: "manuscript.md", "open-after": true },
};

type Step = (typeof BUILTIN_STEPS)[number];
const textOf = ({ description: d }: Step) => [
  d.name,
  d.description,
  ...flatMap(d.options, (o) => [o.name, o.description]),
];
const allText = () =>
  fromPairs(BUILTIN_STEPS.map((s) => [s.id, textOf(s)]));

describe("Built-in step translations", () => {
  let locale: string;
  beforeEach(() => {
    locale = "en";
    vi.stubGlobal("window", {
      moment: { locale: () => locale },
      eval: globalThis.eval,
    });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    userScriptSteps.set(null);
  });

  it("keeps the English text, including after switching locale", () => {
    expect(allText()).toEqual(ENGLISH);
    locale = "ko";
    expect(allText()).not.toEqual(ENGLISH);
    locale = "fr";
    expect(allText()).toEqual(ENGLISH);
  });

  it("has Korean for exactly the built-in steps and options", () => {
    locale = "ko";
    for (const [id, text] of Object.entries(allText())) {
      for (const s of text) expect(s, `${id}: ${s}`).toMatch(/[가-힣]/);
    }
    expect(
      fromPairs(
        Object.entries(compileStepTranslations.ko).map(([id, s]) => [
          id,
          Object.keys(s.options ?? {}).sort(),
        ])
      )
    ).toEqual(
      fromPairs(
        Object.entries(DEFAULTS).map(([id, o]) => [id, Object.keys(o).sort()])
      )
    );
  });

  it.each(["en", "ko"])("keeps ids, defaults and saved data in %s", (l) => {
    locale = l;
    for (const step of BUILTIN_STEPS) {
      const { canonicalID, options } = step.description;
      expect(canonicalID).toEqual(step.id);
      expect(
        fromPairs(options.map((o) => [o.id, o.default]))
      ).toEqual(DEFAULTS[step.id]);
      expect(step.optionValues).toEqual(DEFAULTS[step.id]);
    }

    const saved = {
      name: "w",
      description: "",
      steps: Object.entries(DEFAULTS).map(([id, optionValues]) => ({
        id,
        optionValues,
      })),
    };
    const loaded = deserializeWorkflow(saved);
    expect(serializeWorkflow(loaded)).toEqual(saved);
    expect(JSON.stringify(serializeWorkflow(loaded))).toEqual(
      JSON.stringify(saved)
    );
  });

  it("follows the locale in copied steps", () => {
    const [loaded] = deserializeWorkflow({
      name: "w",
      description: "",
      steps: [{ id: "write-to-note", optionValues: {} }],
    }).steps;
    const added = { ...loaded, id: `${loaded.id}-123` };
    expect(textOf(added)).toEqual(ENGLISH["write-to-note"]);
    locale = "ko";
    expect(added.description.name).toEqual("노트로 저장");
    expect(added.description.options[0].name).toEqual("출력 경로");
  });

  it("falls back to English for untranslated steps and options", () => {
    locale = "ko";
    const make = (id: string) =>
      makeBuiltinStep({
        id,
        description: {
          name: "New Step",
          description: "Does something new.",
          availableKinds: [CompileStepKind.Scene],
          options: [
            { id: "new", name: "New", description: "New.", type: 0, default: 1 },
          ],
        },
        compile: (a) => a,
      });

    expect(textOf(localizeStep(make("new-step")))).toEqual([
      "New Step",
      "Does something new.",
      "New",
      "New.",
    ]);

    expect(textOf(localizeStep(make("remove-links")))).toEqual([
      "링크 제거",
      "위키링크나 외부 링크를 제거합니다.",
      "New",
      "New.",
    ]);
  });

  it("leaves user script steps and the missing-step placeholder alone", async () => {
    locale = "ko";
    const js = `module.exports = {
      description: {
        name: "Remove Links",
        description: "Mine.",
        availableKinds: ["Scene"],
        options: [{ id: "remove-wikilinks", name: "Opt", description: "My opt.", type: "Boolean", default: true }],
      },
      compile: (a) => a,
    };`;
    const path = "remove-links.js";
    const vault: any = {
      adapter: {
        exists: async () => true,
        list: async () => ({ files: [path] }),
        read: async () => js,
      },
    };
    const saved = {
      name: "w",
      description: "",
      steps: [{ id: path, optionValues: { "remove-wikilinks": true } }],
    };
    workflows.set({ w: deserializeWorkflow(saved) });
    expect(textOf(get(workflows).w.steps[0])).toEqual(["", ""]);
    expect(PLACEHOLDER_MISSING_STEP.description.name).toEqual("");

    const [step] = await new UserScriptObserver(vault, "x").loadUserSteps();
    const text = ["Remove Links", "Mine.", "Opt", "My opt."];
    expect(textOf(step)).toEqual(text);
    const reloaded = deserializeWorkflow(saved);
    expect(textOf(reloaded.steps[0])).toEqual(text);
    expect(serializeWorkflow(reloaded)).toEqual(saved);
  });
});
