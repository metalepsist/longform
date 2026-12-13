import { afterEach, describe, expect, it, vi } from "vitest";
import {
  RemoveTasksStep,
  removeTasksFromContent,
} from "src/compile/steps/remove-tasks";

describe("Removing Tasks", () => {
  it("removes checked and unchecked task items with each Markdown list marker", () => {
    expect(
      removeTasksFromContent(
        "- [ ] unchecked dash\n* [x] checked star\n+ [X] checked plus\nKeep this"
      )
    ).toEqual("Keep this");
  });

  it("preserves task-like lines inside fenced code blocks", () => {
    expect(
      removeTasksFromContent(
        "Before\n```markdown\n- [ ] example\n```\n- [ ] actual task\nAfter"
      )
    ).toEqual("Before\n```markdown\n- [ ] example\n```\nAfter");
  });

  it("preserves tilde-fenced code blocks", () => {
    expect(
      removeTasksFromContent("~~~markdown\n+ [ ] example\n~~~\n* [ ] actual task")
    ).toEqual("~~~markdown\n+ [ ] example\n~~~");
  });
});

describe("Remove Tasks step text", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("follows the current locale without changing the step ID", () => {
    let locale = "en";
    vi.stubGlobal("window", { moment: { locale: () => locale } });
    const { description } = RemoveTasksStep;

    expect(description.name).toEqual("Remove Checkboxes");
    expect(description.description).toEqual(
      "Removes Markdown checkboxes and task list items."
    );

    locale = "ko";
    expect(description.name).toEqual("체크박스 제거");
    expect(description.description).toEqual(
      "마크다운 체크박스가 있는 할 일 항목을 내용까지 줄 전체 제거합니다."
    );

    expect(RemoveTasksStep.id).toEqual("remove-tasks");
    expect(description.canonicalID).toEqual("remove-tasks");
  });
});
