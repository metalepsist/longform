import { describe, expect, it } from "vitest";
import type { Workflow } from "src/compile/steps/abstract-compile-step";
import { withWorkflowNamed } from "src/compile/workflow-names";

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
});
