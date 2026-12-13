import { describe, expect, it } from "vitest";
import type { Workflow } from "src/compile/steps/abstract-compile-step";
import {
  withWorkflowLinked,
  withWorkflowNamed,
} from "src/compile/workflow-names";
import type { Draft } from "src/model/types";

const workflow = (name: string): Workflow => ({
  name,
  description: `${name} description`,
  steps: [],
});
const stored = () => ({ A: workflow("A"), B: workflow("B") });

describe("Naming a workflow", () => {
  it("adds an empty workflow", () => {
    expect(withWorkflowNamed(stored(), "C", null)).toEqual({
      ...stored(),
      C: { name: "C", description: "", steps: [] },
    });
  });

  it("renames a workflow and keeps its contents", () => {
    expect(withWorkflowNamed(stored(), "C", "A")).toEqual({
      B: workflow("B"),
      C: { ...workflow("A"), name: "C" },
    });
  });

  it("keeps a workflow that is renamed to its own name", () => {
    expect(withWorkflowNamed(stored(), "A", "A")).toEqual(stored());
  });

  it("refuses a name that another workflow has", () => {
    const workflows = stored();
    expect(withWorkflowNamed(workflows, "B", "A")).toBeNull();
    expect(withWorkflowNamed(workflows, "B", null)).toBeNull();
    expect(workflows).toEqual(stored());
  });

  it("creates nothing when the workflow to rename is missing", () => {
    const workflows = stored();
    expect(withWorkflowNamed(workflows, "C", "Gone")).toBe(workflows);
    expect(withWorkflowNamed(workflows, "B", "Gone")).toBe(workflows);
    expect(workflows).toEqual(stored());
  });
});

const draft = (vaultPath: string, workflow: string | null): Draft => ({
  format: "single",
  title: vaultPath.split("/")[0],
  titleInFrontmatter: true,
  draftTitle: null,
  vaultPath,
  workflow,
});

describe("Linking drafts to a named workflow", () => {
  const drafts = () => [
    draft("Novel/1.md", "A"),
    draft("Novel/2.md", "A"),
    draft("Story/1.md", "A"),
    draft("Story/2.md", "B"),
    draft("Essay/1.md", null),
  ];
  const links = (linked: Draft[]) => linked.map((d) => d.workflow);

  it("moves every draft of a renamed workflow, in any project", () => {
    const before = drafts();
    const after = withWorkflowLinked(before, 0, "C", "A");
    expect(links(after)).toEqual(["C", "C", "C", "B", null]);
    expect(after[3]).toBe(before[3]);
    expect(after[4]).toBe(before[4]);
    expect(before).toEqual(drafts());
  });

  it("links only the current draft to a new workflow", () => {
    expect(links(withWorkflowLinked(drafts(), 0, "C", null))).toEqual([
      "C",
      "A",
      "A",
      "B",
      null,
    ]);
  });

  it("changes nothing when the name is unchanged", () => {
    expect(withWorkflowLinked(drafts(), 0, "A", "A")).toEqual(drafts());
  });
});
