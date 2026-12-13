import type { Locale } from ".";
import { getLocale } from ".";
import { DEFAULT_WORKFLOWS, WorkflowError } from "src/compile";

/**
 * Display text for validation errors and the default workflow. English is not
 * listed: errors are compared by their English text, and the default workflow's
 * name and description are saved in plugin data (the name also in project
 * frontmatter), so these are translated only when shown.
 */
const workflowTranslations: Partial<
  Record<
    Locale,
    {
      errors: Record<Exclude<WorkflowError, WorkflowError.Valid>, string>;
      defaultName: string;
      defaultDescription: string;
    }
  >
> = {
  ko: {
    errors: {
      [WorkflowError.BadFirstStep]:
        "첫 번째 스텝은 씬 또는 결합 스텝이어야 합니다. 컴파일은 모든 씬을 입력으로 받아 시작합니다.",
      [WorkflowError.MissingJoinStep]:
        "원고 스텝은 결합 스텝 뒤에 와야 합니다. 원고 스텝은 전체 씬이 아니라 하나의 파일에서 실행됩니다.",
      [WorkflowError.ScenesStepPostJoin]:
        "결합 스텝 뒤에는 씬 스텝이나 결합 스텝이 올 수 없습니다. 이 시점부터는 스텝이 하나의 파일에서 실행되어야 합니다.",
      [WorkflowError.UnloadedStep]:
        "이 워크플로에 불러올 수 없는 스텝이 있습니다. 해당 스텝을 삭제하거나 다른 스텝으로 바꾸세요.",
      [WorkflowError.JoinForSingle]:
        "단일 씬 프로젝트에서는 결합 스텝을 사용할 수 없습니다.",
    },
    defaultName: "기본 워크플로",
    defaultDescription:
      "처음 시작할 때 쓰는 워크플로입니다. 자유롭게 편집하거나 이름을 바꿔도 되고, 삭제한 뒤 직접 만들어도 됩니다.",
  },
};

const DEFAULT_WORKFLOW = DEFAULT_WORKFLOWS["Default Workflow"];

export function workflowErrorText(error: WorkflowError): string {
  return error === WorkflowError.Valid
    ? error
    : workflowTranslations[getLocale()]?.errors[error] ?? error;
}

/**
 * Text to show for a workflow's name. Never save the result.
 * @param allNames Every stored name; if the user took the translated name for
 * another workflow, the default keeps its stored name so the two stay distinct.
 */
export function workflowNameText(name: string, allNames: string[]): string {
  const translated = workflowTranslations[getLocale()]?.defaultName;
  return translated &&
    name === DEFAULT_WORKFLOW.name &&
    !allNames.includes(translated)
    ? translated
    : name;
}

/** Text to show for a workflow's description. Never save the result. */
export function workflowDescriptionText(description: string): string {
  return description === DEFAULT_WORKFLOW.description
    ? workflowTranslations[getLocale()]?.defaultDescription ?? description
    : description;
}
