import type { Locale } from ".";

type DisplayText = { name: string; description: string };
type StepText = DisplayText & { options?: Record<string, DisplayText> };

/**
 * Display text for built-in compile steps, keyed by the step's canonicalID and
 * then by option ID. English is not listed: it comes from the step files and is
 * the fallback for anything missing here.
 */
export const compileStepTranslations: Partial<
  Record<Locale, Record<string, StepText>>
> = {
  ko: {
    "add-frontmatter": {
      name: "프론트매터 추가",
      description: "원고 맨 앞에 YAML 프론트매터를 추가합니다.",
      options: {
        frontmatter: {
          name: "프론트매터",
          description: "원고의 프론트매터에 추가할 YAML입니다.",
        },
      },
    },
    "concatenate-text": {
      name: "텍스트 이어 붙이기",
      description: "모든 씬을 순서대로 이어 붙여 하나의 원고로 만듭니다.",
      options: {
        separator: {
          name: "구분자",
          description: "이어 붙이는 씬 사이에 넣을 텍스트입니다.",
        },
      },
    },
    "prepend-title": {
      name: "씬 제목 추가",
      description: "씬 본문 앞에 씬 제목을 추가합니다.",
      options: {
        format: {
          name: "제목 형식",
          description:
            "제목의 형식입니다. $1은 제목으로 바뀌고, $2가 있으면 씬 번호로 바뀝니다. 텍스트를 $3{}로 감싸면 씬의 들여쓰기 단계에 1을 더한 횟수만큼 반복됩니다. 예를 들어 들여쓰지 않은 씬에서 $3{#}은 “#”이 됩니다.",
        },
        separator: {
          name: "구분자",
          description: "제목과 씬 본문 사이에 넣을 텍스트입니다.",
        },
      },
    },
    "remove-comments": {
      name: "주석 제거",
      description: "마크다운 주석이나 HTML 주석을 제거합니다.",
      options: {
        "remove-markdown-comments": {
          name: "마크다운 주석 제거",
          description: "마크다운 형식의 주석(%% 텍스트 %%)을 제거합니다.",
        },
        "remove-html-comments": {
          name: "HTML 주석 제거",
          description: "HTML 형식의 주석(<!-- 텍스트 -->)을 제거합니다.",
        },
      },
    },
    "remove-links": {
      name: "링크 제거",
      description: "위키링크나 외부 링크를 제거합니다.",
      options: {
        "remove-wikilinks": {
          name: "위키링크 제거",
          description: "[[위키링크]]에서 대괄호를 제거합니다.",
        },
        "remove-external-links": {
          name: "외부 링크 제거",
          description: "외부 링크를 제거하고 링크 텍스트만 남깁니다.",
        },
      },
    },
    "remove-strikethroughs": {
      name: "취소선 제거",
      description: "취소선을 그은 ~~텍스트~~를 내용까지 제거합니다.",
    },
    "remove-tasks": {
      name: "체크박스 제거",
      description:
        "마크다운 체크박스가 있는 할 일 항목을 내용까지 줄 전체 제거합니다.",
    },
    "strip-frontmatter": {
      name: "프론트매터 제거",
      description: "씬 또는 원고에서 YAML 프론트매터 부분을 제거합니다.",
    },
    "write-to-note": {
      name: "노트로 저장",
      description: "원고를 볼트에 노트로 저장합니다.",
      options: {
        target: {
          name: "출력 경로",
          description:
            "생성할 원고 노트의 경로입니다. '/'로 시작하면 볼트 루트 기준이고, 그 외에는 프로젝트 기준입니다. $1은 프로젝트 제목으로 바뀝니다.",
        },
        "open-after": {
          name: "컴파일한 원고 열기",
          description: "켜면 컴파일한 원고를 새 탭에서 엽니다.",
        },
      },
    },
  },
};
