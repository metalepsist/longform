import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  calculateWorkflow,
  CompileStepKind,
  DEFAULT_WORKFLOWS,
  explainStepKind,
  formatStepKind,
  WorkflowError,
} from "src/compile";
import {
  deserializeWorkflow,
  serializeWorkflow,
} from "src/compile/serialization";
import {
  workflowDescriptionText,
  workflowErrorText,
  workflowNameText,
} from "src/i18n/workflows";

// Saved in plugin data, and the name also in project frontmatter. If a merge
// changes the English, update the Korean to match.
const NAME = "Default Workflow";
const DESCRIPTION =
  "A starter workflow. Feel free to edit, rename, or delete it and create your own.";
const KINDS = Object.values(CompileStepKind);

describe("Workflow translations", () => {
  let locale: string;
  beforeEach(() => {
    locale = "en";
    vi.stubGlobal("window", { moment: { locale: () => locale } });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(["en", "ko"])("keeps the default workflow's saved data in %s", (l) => {
    locale = l;
    expect(Object.keys(DEFAULT_WORKFLOWS)).toEqual([NAME]);
    const saved = DEFAULT_WORKFLOWS[NAME];
    expect([saved.name, saved.description]).toEqual([NAME, DESCRIPTION]);
    expect(serializeWorkflow(deserializeWorkflow(saved))).toEqual(saved);
  });

  it("shows the untouched default in Korean, and anything else as stored", () => {
    expect(workflowNameText(NAME, [NAME])).toEqual(NAME);
    expect(workflowDescriptionText(DESCRIPTION)).toEqual(DESCRIPTION);

    locale = "ko";
    expect(workflowNameText(NAME, [NAME])).toEqual("기본 워크플로");
    expect(workflowDescriptionText(DESCRIPTION)).toMatch(/[가-힣]/);
    for (const s of ["", "default workflow", `${NAME} 2`, "내 워크플로"]) {
      expect(workflowNameText(s, [NAME, s])).toEqual(s);
    }
    for (const s of ["", `${DESCRIPTION} `, "내 설명"]) {
      expect(workflowDescriptionText(s)).toEqual(s);
    }
  });

  it("keeps the default distinct from a workflow with its Korean name", () => {
    locale = "ko";
    const names = [NAME, "기본 워크플로"];
    expect(names.map((n) => workflowNameText(n, names))).toEqual(names);
  });

  it("translates errors and step kinds only when shown", () => {
    const errors = Object.values(WorkflowError);
    expect(errors.map(workflowErrorText)).toEqual(errors);
    expect(KINDS.map(formatStepKind)).toEqual(["Scene", "Join", "Manuscript"]);

    locale = "ko";
    expect(workflowErrorText(WorkflowError.Valid)).toEqual("");
    for (const e of errors.filter((e) => e !== WorkflowError.Valid)) {
      expect(workflowErrorText(e)).toMatch(/[가-힣]/);
    }
    expect(KINDS.map(formatStepKind)).toEqual(["씬", "결합", "원고"]);
    for (const k of KINDS) expect(explainStepKind(k)).toMatch(/[가-힣]/);

    const workflow = deserializeWorkflow(DEFAULT_WORKFLOWS[NAME]);
    expect(calculateWorkflow(workflow, false)[0].error).toEqual(
      "Single-scene projects do not support Join steps."
    );
    expect(calculateWorkflow(workflow, true)[1]).toEqual([
      "Scene",
      "Scene",
      "Scene",
      "Join",
      "Manuscript",
    ]);
  });
});
