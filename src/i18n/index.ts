const translations = {
  en: {
    // Headings
    headingComposition: "Composition",
    headingCompile: "Compile",
    headingWordCounts: "Count",
    headingGoal: "Goal",
    headingSession: "Sessions",
    headingTroubleshooting: "Troubleshooting",
    headingCredits: "Credits",

    // ProjectDetails panel
    projectMetadataHeading: "Project Metadata",
    wordCountSectionHeading: (unit: string) =>
      unit === "words" ? "Word Count" : "Count",
    draftsHeading: "Drafts",
    sortDrafts: "Sort drafts",
    newDraft: "New draft",
    sortDraftsNameAsc: "Name, A to Z",
    sortDraftsNameDesc: "Name, Z to A",

    // Explorer tabs
    tabLabels: { Scenes: "Scenes", Project: "Project", Compile: "Compile" },
    noProjectsHint:
      "To begin, find or create a folder somewhere in your vault in which you would like to create your novel. Right-click it and select",

    // Scenes tab
    newScenePlaceholder: "New Scene",
    sceneNameTaken: "A scene with this name already exists in this draft.",
    sceneNameInvalid: (characters: string) =>
      `A scene name cannot contain the characters: ${characters}`,
    unknownFilesFound: (count: number) =>
      `Longform has found ${count} new file${
        count === 1 ? "" : "s"
      } in your scenes folder.`,
    addAllFiles: "Add all",
    ignoreAllFiles: "Ignore all",
    addFile: "Add",
    ignoreFile: "Ignore",
    renameScene: "Rename",
    deleteScene: "Delete",
    openSceneInNewTab: "Open in new pane",
    addSceneAbove: "Add new scene above",
    addSceneBelow: "Add new scene below",
    ignoreScene: "Ignore note in Longform",
    nestedScenes: (name: string) => `Scenes under "${name}"`,
    undidSceneReorder: "Undid scene reordering",
    redidSceneReorder: "Redid scene reordering",

    // New Draft dialog. The summary runs: lead, copied (if on), from, draft, at, path.
    newDraftHeading: (project: string) => `New Draft of ${project}`,
    newDraftDesc:
      "Create a new version of this project. Use the name/version field below to give your draft an internal name that describes it relative to the larger project.",
    newDraftName: "Draft Name/Version",
    newDraftNamePlaceholder: "Version 5_final",
    copyScenes: "Copy Scenes",
    copyScenesDesc:
      "If on, all scenes in the current draft will be copied to the new one.",
    newDraftSummary: {
      lead: "You are creating a new draft",
      copied: "with copied scenes",
      from: "from your current draft",
      at: " at",
    },
    create: "Create",

    // New Project dialog. The folder menu item is also named in noProjectsHint.
    createLongformProject: "Create Longform Project",
    newProjectHeading: "Create Project",
    formatMulti: "Multi",
    formatSingle: "Single",
    multiSceneIntro: {
      before: "A ",
      term: "multi-scene project",
      after:
        " is comprised of many ordered notes, called “scenes,” that you can combine together into your manuscript. It also includes an index file, the YAML frontmatter of which is used by Longform to track your project.",
    },
    multiSceneFolderDesc:
      "Because this project type involves multiple notes, Longform will create an enclosing folder for your project and its scenes. You can always rename the folder, the index file, or both.",
    singleSceneIntro: {
      before: "A ",
      term: "single-scene project",
      after:
        " is a single note, perhaps a short story or essay, that includes its own YAML frontmatter which is used by Longform to track your project.",
    },
    newProjectTitlePlaceholder: "My Project Title",
    newProjectSummary: { before: "You are creating a ", after: " at" },

    // Command names. Obsidian shows them after "Longform: ".
    commandCompileCurrent: "Compile current project with current workflow",
    commandCompileSelection: "Compile project…",
    commandFocusCurrentDraft: "Open current note’s project",
    commandPreviousScene: "Previous scene",
    commandPreviousSceneAtIndent: "Previous scene at indent level",
    commandNextScene: "Next scene",
    commandNextSceneAtIndent: "Next scene at indent level",
    commandIndentScene: "Indent scene",
    commandUnindentScene: "Unindent scene",
    commandJumpToProject: "Jump to project",
    commandJumpToScene: "Jump to scene in current project",
    commandShowLongform: "Open Longform pane",
    commandRevealProjectFolder: "Reveal current project in navigation",
    commandFocusNewSceneField: "Focus new scene field",
    commandInsertMultiScene: "Insert multi-scene frontmatter",
    commandInsertSingleScene: "Insert single-scene frontmatter",
    commandStartNewSession: "Start new writing session",

    // Key hints in the project, draft, workflow and scene choosers
    hintNavigate: "to navigate",
    hintChooseDraft: "to choose draft",
    hintChooseWorkflow: "to choose workflow",
    hintCompile: "to compile",
    hintOpenInLongform: "to open in Longform",
    hintOpen: "to open",
    hintOpenInNewTab: "to open in a new pane",
    hintDismiss: "to dismiss",

    // Project tab
    projectTitle: "Title",
    sceneFolder: "Scene Folder",
    sceneFolderWarning:
      "Changing scene folder does not move scenes. If you’re moving scenes to a new folder, move them in your vault first, then change this setting.",
    sceneTemplate: "Scene Template",
    sceneTemplateHint:
      "This file will be used as a template when creating new scenes via the New Scene… field. If you use a templating plugin (Templater or the core plugin) it will be used to process this template.",
    sceneCountLabel: "Scene:",
    sceneCountTooltip: "Count in this scene of this project.",
    draftCountLabel: "Draft:",
    draftCountTooltip: "Count in just this draft of this project.",
    projectCountLabel: "Project:",
    projectCountTooltip: "Count across all drafts of this project.",
    wordSingular: "word",
    wordPlural: "words",
    renameDraft: "Rename",

    // Compile tab: step kinds
    stepKindScene: "Scene",
    stepKindJoin: "Join",
    stepKindManuscript: "Manuscript",
    stepKindSceneDesc:
      "Runs on every scene in your manuscript and outputs the resulting scenes.",
    stepKindJoinDesc:
      "Accepts all scenes as input and outputs a single manuscript.",
    stepKindManuscriptDesc: "Runs once on your compiled manuscript.",

    // Compile tab: workflows
    newWorkflowPlaceholder: "New Workflow…",
    renameWorkflowPlaceholder: "My Cool Workflow",
    noWorkflowsHint: "Create a new workflow to begin →",
    workflowActions: "Workflow Actions",
    workflowDescriptionPlaceholder:
      "Click here to leave a description of your workflow…",
    addWorkflow: "Add new workflow",
    renameWorkflow: (name: string) => `Rename "${name}"`,
    workflowNameTaken: (name: string) =>
      `A workflow named "${name}" already exists. Enter a different name.`,
    deleteWorkflow: (name: string) => `Delete "${name}"`,
    deleteWorkflowTitle: (name: string) => `Delete ${name}?`,
    deleteWorkflowWarning:
      "Really delete this workflow? This can’t be undone.",
    deleteWorkflowConfirm: "Delete",
    cancel: "Cancel",

    // Compile tab: steps
    addStep: "+ Add Step",
    removeStep: (name: string) => `Remove "${name}"`,
    invalidStep: "Invalid Step",
    invalidStepDesc:
      "This workflow contains a step that could not be loaded. Please delete the step to be able to run this workflow. If you’re on mobile, this may be a user script step that did not load.",

    // Compile tab: help list. Scene, Join and Manuscript follow the bold step kind.
    compileHelpOrder: "Compile workflows run their steps in order.",
    compileHelpScene: "workflows run once per scene.",
    compileHelpJoin:
      "workflows run once and combine the rest of your scene steps into a single manuscript.",
    compileHelpManuscript: "steps run once on the joined manuscript.",
    compileHelpDrag: "Drag to rearrange.",
    compileHelpDocs: "Documentation here.",

    // Compile tab: running
    compileButton: "Compile",
    compileWillRun: (count: number) => `Will run ${count} steps.`,
    compileProgress: (step: number, total: number, kind: string) =>
      `Step ${step}/${total} (${kind})`,
    compileError: (error: string) =>
      `${error}. See dev console for more details.`,
    compileSuccess: "Compiled manuscript.",
    compileCompleteNotice: "Compile complete.",

    // Add Compile Step dialog
    addStepModalTitle: "Add Compile Step to Workflow",
    addStepModalDesc:
      "Choose a step from the following options to add to your current compile workflow.",
    builtInSteps: "Built-in Steps",
    userScriptSteps: "User Script Steps",

    // Composition
    newSceneTemplate: "New scene template",
    newSceneTemplatePlaceholder: "templates/Scene.md",
    newSceneTemplateDesc:
      "This file will be used as a template when creating new scenes via the New Scene… field. If you use a templating plugin (Templater or the core plugin) it will be used to process this template. This setting applies to all projects and can be overridden per-project in the Project > Project Metadata settings in the Longform pane.",
    showSceneNumbers: "Show scene numbers in Scenes tab",
    showSceneNumbersDesc:
      "If on, shows numbers for scenes with subscenes separated by periods, e.g. 1.1.2. Create subscenes by dragging a scene to an indent under an existing scene, or us an indent command.",
    writeSceneIndex: "Write scene index to frontmatter",
    writeSceneIndexDesc:
      "If enabled, will add a scene index, and scene number, to the frontmatter of scene files.",

    // Compile
    userScriptFolder: "User script step folder",
    userScriptFolderPlaceholder: "my/script/steps/",
    userScriptFolderDesc:
      ".js files in this folder will be available as User Script Steps in the Compile panel.",
    userScriptFolderFooter:
      "User Script Steps are automatically loaded from this folder. Changes to .js files in this folder are synced with Longform after a slight delay. If your script does not appear here or in the Compile tab, you may have an error in your script—check the dev console for it.",
    stepsLoaded: (count: number) =>
      `Loaded ${count} step${count !== 1 ? "s" : ""}:`,
    noStepsLoaded: "No steps loaded.",

    // Word Counts & Sessions
    countUnit: "Count unit",
    countUnitDesc:
      "Choose how to measure writing progress. 'Words' is the default. Character counts (with or without spaces) are useful for languages like Korean where word boundaries are less meaningful.",
    countUnitWords: "Words",
    countUnitCharsWithSpaces: "Characters (with spaces)",
    countUnitCharsNoSpaces: "Characters (without spaces)",
    showWordCountInStatusBar: "Show count in status bar",
    // Goal
    sessionGoalName: (unit: string) => {
      if (unit === "chars-with-spaces") return "Session goal: characters with spaces";
      if (unit === "chars-no-spaces") return "Session goal: characters without spaces";
      return "Session word count goal";
    },
    showWordCountInStatusBarDesc:
      "Shows the count in the status bar according to the count unit setting. Click the status item to show the focused note's project.",
    startNewSessionEachDay: "Start new writing sessions each day",
    startNewSessionEachDayDesc:
      "You can always manually start a new session by running the Longform: Start New Writing Session command. Turning this off will cause writing sessions to carry over across multiple days until you manually start a new one.",
    sessionWordCountGoal: "Session word count goal",
    sessionWordCountGoalDesc:
      "A number of words to target for a given writing session.",
    goalAppliesTo: "Goal applies to",
    goalAppliesToDesc:
      "You can set your session goal to target all Longform writing, or you can make each project or scene have its own discrete goal.",
    goalAllProjects: "all projects",
    goalEachProject: "each project individually",
    goalEachScene: "each scene or single-scene project",
    notifyOnGoalReached: "Notify on goal reached",
    countDeletionsAgainstGoal: "Count deletions against goal",
    countDeletionsAgainstGoalDesc:
      "If on, deleting words will count as negative words written. You cannot go below zero for a session.",
    sessionsToKeep: "Sessions to keep",
    sessionsToKeepDesc: "Number of sessions to store locally.",
    storeSessionData: "Store session data",
    storeSessionDataDesc:
      "Where your writing session data is stored. By default, data is stored alongside other Longform settings in the plugin's data.json file. You may instead store it in a separate .json file in the plugin folder, or in a file in your vault. You may want to do this for selective sync or git reasons.",
    sessionStorageWithSettings: "with Longform settings",
    sessionStoragePluginFolder:
      "as a .json file in the longform/ plugin folder",
    sessionStorageVaultFile: "as a file in your vault",
    sessionStorageFile: "Session storage file",
    sessionStorageFileDesc:
      "Location in your vault to store session JSON. Created if does not exist, overwritten if it does.",

    // Troubleshooting
    waitForSync: "Wait for Obsidian Sync",
    waitForSyncDesc:
      "Prevent Longform from running until Obsidian Sync completes its first sync. If you are using Sync, you may want to enable this if you experience issues with scenes disappearing or falsely being shown as new.",
    enableFallbackWait: "Enable fallback wait",
    enableFallbackWaitDesc:
      "If sync status cannot be detected, wait for the time specified below before looking for scenes.",
    fallbackWaitTime: "Fallback wait time",
    fallbackWaitTimeDesc:
      "Time to wait in seconds if sync status cannot be detected.",

    // Credits
    creditsAuthor:
      'Longform written and maintained by <a href="https://kevinbarrett.org">Kevin Barrett</a>.',
    creditsRepo:
      'Read the source code and report issues at <a href="https://github.com/kevboh/longform">https://github.com/kevboh/longform</a>.',
    creditsIcon:
      'Icon made by <a href="https://www.flaticon.com/authors/zlatko-najdenovski" title="Zlatko Najdenovski">Zlatko Najdenovski</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a>.',
  },

  ko: {
    // Headings
    headingComposition: "작성",
    headingCompile: "컴파일",
    headingWordCounts: "카운트",
    headingGoal: "목표",
    headingSession: "세션",
    headingTroubleshooting: "문제 해결",
    headingCredits: "크레딧",

    // ProjectDetails panel
    projectMetadataHeading: "메타데이터",
    wordCountSectionHeading: (_unit: string) => "카운트",
    draftsHeading: "초안",
    sortDrafts: "초안 정렬",
    newDraft: "새 초안",
    sortDraftsNameAsc: "이름 오름차순",
    sortDraftsNameDesc: "이름 내림차순",

    // Explorer tabs
    tabLabels: { Scenes: "씬", Project: "프로젝트", Compile: "컴파일" },
    noProjectsHint:
      "시작하려면 소설을 쓸 폴더를 볼트에서 찾거나 새로 만드세요. 그런 다음 폴더를 우클릭하고 이 메뉴를 선택하세요:",

    // Scenes tab
    newScenePlaceholder: "새 씬",
    sceneNameTaken: "이 초안에 같은 이름의 씬이 이미 있습니다.",
    sceneNameInvalid: (characters: string) =>
      `씬 이름에는 다음 문자를 쓸 수 없습니다: ${characters}`,
    unknownFilesFound: (count: number) =>
      `씬 폴더에서 새 파일 ${count}개를 찾았습니다.`,
    addAllFiles: "모두 추가",
    ignoreAllFiles: "모두 무시",
    addFile: "추가",
    ignoreFile: "무시",
    renameScene: "이름 변경",
    deleteScene: "삭제",
    openSceneInNewTab: "새 탭에서 열기",
    addSceneAbove: "위에 새 씬 추가",
    addSceneBelow: "아래에 새 씬 추가",
    ignoreScene: "Longform에서 이 노트 무시",
    nestedScenes: (name: string) => `"${name}" 아래의 씬`,
    undidSceneReorder: "씬 순서 변경을 취소했습니다.",
    redidSceneReorder: "씬 순서 변경을 다시 적용했습니다.",

    // New Draft dialog. The summary runs: lead, copied (if on), from, draft, at, path.
    newDraftHeading: (project: string) => `"${project}" 새 초안`,
    newDraftDesc:
      "이 프로젝트의 새 버전을 만듭니다. 프로젝트의 다른 초안과 구별할 수 있는 이름이나 버전을 아래에 입력하세요.",
    newDraftName: "초안 이름/버전",
    newDraftNamePlaceholder: "버전 5_최종",
    copyScenes: "씬 복사",
    copyScenesDesc: "켜면 현재 초안의 모든 씬을 새 초안으로 복사합니다.",
    newDraftSummary: {
      lead: "새 초안을 만듭니다.",
      copied: "씬도 함께 복사합니다.",
      from: "현재 초안:",
      at: ", 새 초안 경로:",
    },
    create: "만들기",

    // New Project dialog. The folder menu item is also named in noProjectsHint.
    createLongformProject: "Longform 프로젝트 만들기",
    newProjectHeading: "프로젝트 만들기",
    formatMulti: "다중 씬",
    formatSingle: "단일 씬",
    multiSceneIntro: {
      before: "",
      term: "다중 씬 프로젝트",
      after:
        "는 ‘씬’이라고 부르는 여러 노트를 순서대로 엮어 하나의 원고로 합칠 수 있는 프로젝트입니다. 인덱스 파일도 포함되며, Longform은 이 파일의 YAML 프론트매터로 프로젝트를 관리합니다.",
    },
    multiSceneFolderDesc:
      "이 유형은 노트를 여러 개 사용하므로 Longform이 프로젝트와 씬을 담을 폴더를 만듭니다. 폴더와 인덱스 파일의 이름은 언제든지 바꿀 수 있습니다.",
    singleSceneIntro: {
      before: "",
      term: "단일 씬 프로젝트",
      after:
        "는 단편 소설이나 에세이처럼 노트 하나로 이루어진 프로젝트입니다. Longform은 이 노트의 YAML 프론트매터로 프로젝트를 관리합니다.",
    },
    newProjectTitlePlaceholder: "내 프로젝트 제목",
    newProjectSummary: { before: "", after: "를 만듭니다. 경로:" },

    // Command names. Obsidian shows them after "Longform: ".
    commandCompileCurrent: "현재 프로젝트를 현재 워크플로로 컴파일",
    commandCompileSelection: "프로젝트 컴파일…",
    commandFocusCurrentDraft: "현재 노트의 프로젝트 선택",
    commandPreviousScene: "이전 씬으로 이동",
    commandPreviousSceneAtIndent: "같은 들여쓰기 단계의 이전 씬으로 이동",
    commandNextScene: "다음 씬으로 이동",
    commandNextSceneAtIndent: "같은 들여쓰기 단계의 다음 씬으로 이동",
    commandIndentScene: "씬 들여쓰기",
    commandUnindentScene: "씬 내어쓰기",
    commandJumpToProject: "프로젝트로 이동",
    commandJumpToScene: "현재 프로젝트의 씬으로 이동",
    commandShowLongform: "패널 열기",
    commandRevealProjectFolder: "파일 탐색기에서 현재 프로젝트 보기",
    commandFocusNewSceneField: "새 씬 입력란으로 이동",
    commandInsertMultiScene: "다중 씬 프론트매터 삽입",
    commandInsertSingleScene: "단일 씬 프론트매터 삽입",
    commandStartNewSession: "새 쓰기 세션 시작",

    // Key hints in the project, draft, workflow and scene choosers
    hintNavigate: "이동",
    hintChooseDraft: "초안 선택으로",
    hintChooseWorkflow: "워크플로 선택으로",
    hintCompile: "컴파일",
    hintOpenInLongform: "Longform에서 열기",
    hintOpen: "열기",
    hintOpenInNewTab: "새 탭에서 열기",
    hintDismiss: "닫기",

    // Project tab
    projectTitle: "제목",
    sceneFolder: "씬 폴더",
    sceneFolderWarning:
      "씬 폴더를 바꿔도 씬은 이동하지 않습니다. 씬을 새 폴더로 옮기려면 먼저 볼트에서 씬을 옮긴 다음 이 설정을 바꾸세요.",
    sceneTemplate: "씬 템플릿",
    sceneTemplateHint:
      "새 씬 추가 시 이 파일이 템플릿으로 사용됩니다. Templater 또는 기본 템플릿 플러그인을 사용 중이라면 해당 플러그인으로 처리됩니다.",
    sceneCountLabel: "씬:",
    sceneCountTooltip: "이 프로젝트의 현재 씬 카운트입니다.",
    draftCountLabel: "초안:",
    draftCountTooltip: "이 프로젝트의 현재 초안만 센 카운트입니다.",
    projectCountLabel: "프로젝트:",
    projectCountTooltip: "이 프로젝트의 모든 초안을 합한 카운트입니다.",
    wordSingular: "단어",
    wordPlural: "단어",
    renameDraft: "이름 변경",

    // Compile tab: step kinds
    stepKindScene: "씬",
    stepKindJoin: "결합",
    stepKindManuscript: "원고",
    stepKindSceneDesc: "원고의 모든 씬에서 실행되며, 처리한 씬을 출력합니다.",
    stepKindJoinDesc: "모든 씬을 입력으로 받아 하나의 원고로 출력합니다.",
    stepKindManuscriptDesc: "컴파일한 원고에서 한 번 실행됩니다.",

    // Compile tab: workflows
    newWorkflowPlaceholder: "새 워크플로…",
    renameWorkflowPlaceholder: "나만의 워크플로",
    noWorkflowsHint: "시작하려면 새 워크플로를 만드세요 →",
    workflowActions: "워크플로 메뉴",
    workflowDescriptionPlaceholder: "여기를 클릭해 워크플로 설명을 입력하세요…",
    addWorkflow: "새 워크플로 추가",
    renameWorkflow: (name: string) => `"${name}" 이름 변경`,
    workflowNameTaken: (name: string) =>
      `"${name}" 워크플로가 이미 있습니다. 다른 이름을 입력하세요.`,
    deleteWorkflow: (name: string) => `"${name}" 삭제`,
    deleteWorkflowTitle: (name: string) => `"${name}" 삭제`,
    deleteWorkflowWarning:
      "이 워크플로를 정말 삭제할까요? 삭제하면 되돌릴 수 없습니다.",
    deleteWorkflowConfirm: "삭제",
    cancel: "취소",

    // Compile tab: steps
    addStep: "+ 스텝 추가",
    removeStep: (name: string) => `"${name}" 제거`,
    invalidStep: "잘못된 스텝",
    invalidStepDesc:
      "이 워크플로에 불러올 수 없는 스텝이 있습니다. 워크플로를 실행하려면 이 스텝을 삭제하세요. 모바일에서는 사용자 스크립트 스텝을 불러오지 못한 것일 수 있습니다.",

    // Compile tab: help list. Scene, Join and Manuscript follow the bold step kind.
    compileHelpOrder: "컴파일 워크플로는 스텝을 순서대로 실행합니다.",
    compileHelpScene: "스텝은 씬마다 한 번씩 실행됩니다.",
    compileHelpJoin:
      "스텝은 한 번 실행되며, 씬 스텝을 거친 씬을 모두 합쳐 하나의 원고로 만듭니다.",
    compileHelpManuscript: "스텝은 결합한 원고에서 한 번 실행됩니다.",
    compileHelpDrag: "드래그해서 순서를 바꿀 수 있습니다.",
    compileHelpDocs: "문서 보기",

    // Compile tab: running
    compileButton: "컴파일",
    compileWillRun: (count: number) => `스텝 ${count}개를 실행합니다.`,
    compileProgress: (step: number, total: number, kind: string) =>
      `스텝 ${step}/${total} (${kind})`,
    compileError: (error: string) =>
      `${error}. 자세한 내용은 개발자 콘솔을 확인하세요.`,
    compileSuccess: "원고를 컴파일했습니다.",
    compileCompleteNotice: "컴파일이 완료되었습니다.",

    // Add Compile Step dialog
    addStepModalTitle: "워크플로에 컴파일 스텝 추가",
    addStepModalDesc: "현재 컴파일 워크플로에 추가할 스텝을 선택하세요.",
    builtInSteps: "기본 제공 스텝",
    userScriptSteps: "사용자 스크립트 스텝",

    // Composition
    newSceneTemplate: "새 씬 템플릿",
    newSceneTemplatePlaceholder: "templates/Scene.md",
    newSceneTemplateDesc:
      "새 씬 추가 시 이 파일이 템플릿으로 사용됩니다. Templater 또는 기본 템플릿 플러그인을 사용 중이라면 해당 플러그인으로 처리됩니다. 이 설정은 모든 프로젝트에 적용되며, Longform 패널의 프로젝트 > 프로젝트 메타데이터에서 프로젝트별로 재정의할 수 있습니다.",
    showSceneNumbers: "씬 탭에서 씬 번호 표시",
    showSceneNumbersDesc:
      "켜면 씬 번호를 표시하며, 하위 씬은 점으로 구분됩니다 (예: 1.1.2). 기존 씬 아래로 드래그하거나 들여쓰기 명령을 사용해 하위 씬을 만들 수 있습니다.",
    writeSceneIndex: "프론트매터에 씬 인덱스 쓰기",
    writeSceneIndexDesc:
      "활성화하면 씬 파일의 프론트매터에 씬 인덱스와 씬 번호가 추가됩니다.",

    // Compile
    userScriptFolder: "사용자 스크립트 스텝 폴더",
    userScriptFolderPlaceholder: "my/script/steps/",
    userScriptFolderDesc:
      "이 폴더의 .js 파일이 컴파일 패널에서 사용자 스크립트 스텝으로 사용됩니다.",
    userScriptFolderFooter:
      "사용자 스크립트 스텝은 이 폴더에서 자동으로 불러옵니다. 폴더 내 .js 파일 변경 사항은 잠시 후 Longform에 반영됩니다. 스크립트가 여기 또는 컴파일 탭에 나타나지 않으면 스크립트에 오류가 있을 수 있습니다—개발자 콘솔을 확인하세요.",
    stepsLoaded: (count: number) => `${count}개의 스텝을 불러왔습니다:`,
    noStepsLoaded: "불러온 스텝이 없습니다.",

    // Word Counts & Sessions
    countUnit: "카운트 단위",
    countUnitDesc:
      "글쓰기 진행 상황을 측정하는 방식을 선택합니다. 한국어는 띄어쓰기 기준 단어보다 글자 수(공백 포함/미포함)가 더 직관적입니다.",
    countUnitWords: "단어",
    countUnitCharsWithSpaces: "글자 수 (공백 포함)",
    countUnitCharsNoSpaces: "글자 수 (공백 미포함)",
    showWordCountInStatusBar: "상태 표시줄에 카운트 표시",
    // Goal
    sessionGoalName: (unit: string) => {
      if (unit === "chars-with-spaces") return "세션 목표: 공백 포함 글자 수";
      if (unit === "chars-no-spaces") return "세션 목표: 공백 미포함 글자 수";
      return "세션 단어 수 목표";
    },
    showWordCountInStatusBarDesc:
      "카운트 단위 설정에 따라 상태 표시줄에 카운트를 표시합니다. 상태 항목을 클릭하면 현재 노트의 프로젝트를 표시합니다.",
    startNewSessionEachDay: "매일 새 쓰기 세션 시작",
    startNewSessionEachDayDesc:
      "언제든지 'Longform: 새 쓰기 세션 시작' 명령으로 수동으로 새 세션을 시작할 수 있습니다. 이 옵션을 끄면 수동으로 새 세션을 시작할 때까지 세션이 여러 날에 걸쳐 이어집니다.",
    sessionWordCountGoal: "세션 단어 수 목표",
    sessionWordCountGoalDesc: "한 세션 동안 달성할 목표 수치입니다.",
    goalAppliesTo: "목표 적용 범위",
    goalAppliesToDesc:
      "세션 목표를 모든 Longform 작성에 적용하거나, 각 프로젝트 또는 씬에 개별 목표를 설정할 수 있습니다.",
    goalAllProjects: "모든 프로젝트",
    goalEachProject: "각 프로젝트 개별",
    goalEachScene: "각 씬 또는 단일 씬 프로젝트",
    notifyOnGoalReached: "목표 달성 시 알림",
    countDeletionsAgainstGoal: "삭제도 작성량에 포함",
    countDeletionsAgainstGoalDesc:
      "켜면 단어를 지울 때 작성량이 그만큼 줄어듭니다. 세션 합계는 0 미만으로 내려가지 않습니다.",
    sessionsToKeep: "보관할 세션 수",
    sessionsToKeepDesc: "기기에 보관할 최대 세션 수입니다.",
    storeSessionData: "세션 데이터 저장 위치",
    storeSessionDataDesc:
      "쓰기 세션 데이터가 저장되는 위치입니다. 기본적으로 플러그인의 data.json에 Longform 설정과 함께 저장됩니다. 플러그인 폴더의 별도 .json 파일이나 볼트 내 파일에 저장할 수도 있습니다 (선택적 동기화 또는 git 사용 시 유용합니다).",
    sessionStorageWithSettings: "Longform 설정과 함께",
    sessionStoragePluginFolder: "longform/ 플러그인 폴더의 .json 파일로",
    sessionStorageVaultFile: "볼트 내 파일로",
    sessionStorageFile: "세션 저장 파일",
    sessionStorageFileDesc:
      "세션 데이터를 저장할 볼트 내 파일 경로입니다. 파일이 없으면 생성되고, 있으면 덮어씁니다.",

    // Troubleshooting
    waitForSync: "Obsidian Sync 대기",
    waitForSyncDesc:
      "Obsidian Sync의 첫 번째 동기화가 완료될 때까지 Longform 실행을 지연합니다. Sync 사용 중 씬이 사라지거나 새 씬으로 잘못 표시되는 문제가 있다면 활성화를 권장합니다.",
    enableFallbackWait: "동기화 감지 실패 시 대기",
    enableFallbackWaitDesc:
      "동기화 상태를 감지할 수 없는 경우 씬을 불러오기 전에 아래 시간만큼 대기합니다.",
    fallbackWaitTime: "대기 시간 (초)",
    fallbackWaitTimeDesc:
      "동기화 상태를 감지할 수 없을 때 대기할 시간(초)입니다.",

    // Credits
    creditsAuthor:
      'Longform은 <a href="https://kevinbarrett.org">Kevin Barrett</a>이 작성 및 유지 관리합니다.',
    creditsRepo:
      '소스 코드 및 이슈 보고: <a href="https://github.com/kevboh/longform">https://github.com/kevboh/longform</a>.',
    creditsIcon:
      '아이콘 제작: <a href="https://www.flaticon.com/authors/zlatko-najdenovski" title="Zlatko Najdenovski">Zlatko Najdenovski</a> from <a href="https://www.flaticon.com/" title="Flaticon">www.flaticon.com</a>.',
  },
} as const;

type TranslationKey = keyof typeof translations.en;
export type Locale = keyof typeof translations;

export function getLocale(): Locale {
  const lang = window.moment?.locale() ?? "en";
  return lang.startsWith("ko") ? "ko" : "en";
}

export function t<K extends TranslationKey>(key: K): (typeof translations.en)[K] {
  const locale = getLocale();
  return (translations[locale] as typeof translations.en)[key];
}
