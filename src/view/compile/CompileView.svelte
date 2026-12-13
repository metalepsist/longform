<script lang="ts">
  // @ts-nocheck
  import type Sortable from "sortablejs";
  import { Notice, type Vault } from "obsidian";

  import {
    type CompileStatus,
    CompileStepKind,
    formatStepKind,
    type Workflow,
    WorkflowError,
    type WorkflowValidationResult,
    calculateWorkflow,
  } from "src/compile";
  import {
    withWorkflowLinked,
    withWorkflowNamed,
  } from "src/compile/workflow-names";
  import { getContext } from "svelte";
  import {
    drafts,
    selectedDraft,
    workflows,
    currentWorkflow,
  } from "src/model/stores";
  import CompileStepView from "./CompileStepView.svelte";
  import SortableList from "../sortable/SortableList.svelte";
  import Icon from "../components/Icon.svelte";
  import AutoTextArea from "../components/AutoTextArea.svelte";
  import type { Draft } from "src/model/types";
  import { t } from "src/i18n";
  import {
    workflowDescriptionText,
    workflowErrorText,
    workflowNameText,
  } from "src/i18n/workflows";

  let workflowContextButton: HTMLElement;
  let workflowInputState: "hidden" | "new" | "rename" = "hidden";
  let workflowInputValue = "";
  let workflowInput: HTMLElement;
  let allWorkflowNames: string[] = [];
  let currentWorkflowName: string | null = null;
  let compileStatus: HTMLElement;
  let defaultCompileStatus: string;
  let isDeletingWorkflow = false;

  const showConfirmModal: (
    title: string,
    description: string,
    yesText: string,
    yesAction: () => void
  ) => void = getContext("showConfirmModal");

  let currentDraftIndex: number;
  $: {
    currentDraftIndex =
      $selectedDraft &&
      $drafts.findIndex((d) => d.vaultPath === $selectedDraft.vaultPath);
  }

  // WORKFLOW MANAGEMENT

  $: allWorkflowNames = Object.keys($workflows).sort() ?? [];

  $: {
    if ($selectedDraft) {
      currentWorkflowName = $selectedDraft.workflow;

      if (
        !isDeletingWorkflow &&
        $selectedDraft &&
        !currentWorkflowName &&
        allWorkflowNames.length > 0
      ) {
        // shadowed here to prevent circular reference
        const _currentDraftIndex = $drafts.findIndex((d) => d.vaultPath === $selectedDraft.vaultPath);
        $drafts[_currentDraftIndex].workflow = allWorkflowNames[0];
      }
    }
  }

  function selectedWorkflow(event: Event) {
    // @ts-ignore
    const title = event.target.value;
    $drafts[currentDraftIndex].workflow = title;
  }

  const showCompileActionsMenu: (
    x: number,
    y: number,
    currentWorkflowName: string,
    action: (type: "new" | "rename" | "delete") => void
  ) => void = getContext("showCompileActionsMenu");

  function workflowAction(type: "new" | "rename" | "delete") {
    if (type == "new") {
      workflowInputState = "new";
    } else if (type == "rename") {
      workflowInputValue = currentWorkflowName;
      workflowInputState = "rename";
    } else if (type == "delete") {
      showConfirmModal(
        t("deleteWorkflowTitle")(
          workflowNameText(currentWorkflowName, allWorkflowNames)
        ),
        t("deleteWorkflowWarning"),
        t("deleteWorkflowConfirm"),
        () => {
          isDeletingWorkflow = true;

          const toDelete = currentWorkflowName;
          const remaining = allWorkflowNames.filter((n) => n != toDelete);
          if (remaining.length > 0) {
            $drafts[currentDraftIndex].workflow = remaining[0];
          } else {
            $drafts[currentDraftIndex].workflow = null;
          }

          $workflows = delete $workflows[toDelete] && $workflows;

          isDeletingWorkflow = false;
        }
      );
    }
  }

  function onWorkflowInputEnter() {
    if (workflowInputValue.length == 0) {
      return;
    }

    const renaming =
      workflowInputState == "rename" ? currentWorkflowName : null;
    const named = withWorkflowNamed($workflows, workflowInputValue, renaming);
    if (!named) {
      new Notice(t("workflowNameTaken")(workflowInputValue));
      return;
    }
    if (named !== $workflows) {
      // Workflows first, so that no draft is saved with a name that does not exist yet.
      $workflows = named;
      $drafts = withWorkflowLinked(
        $drafts,
        currentDraftIndex,
        workflowInputValue,
        renaming
      );
    }
    workflowInputValue = "";
    workflowInputState = "hidden";
  }

  function focusOnInit(el: HTMLElement) {
    el.focus();
  }

  // VALIDATION

  const openCompileStepMenu: () => Vault = getContext("openCompileStepMenu");
  function addStep() {
    openCompileStepMenu();
  }

  const VALID = {
    error: WorkflowError.Valid,
    stepPosition: 0,
  };
  let validation: WorkflowValidationResult = VALID;
  let calculatedKinds: CompileStepKind[] = [];
  $: {
    if ($currentWorkflow) {
      [validation, calculatedKinds] = calculateWorkflow(
        $currentWorkflow,
        $selectedDraft.format === "scenes"
      );
    } else {
      validation = VALID;
      calculatedKinds = [];
    }
  }

  function kindAtIndex(index: number): CompileStepKind | null {
    return index < calculatedKinds.length ? calculatedKinds[index] : null;
  }

  function errorAtIndex(index: number): string | null {
    if (
      validation.error !== WorkflowError.Valid &&
      validation.stepPosition === index
    ) {
      return workflowErrorText(validation.error);
    }
    return null;
  }

  // SORTING
  type StepItem = { id: string; index: number };
  let items: StepItem[];
  $: {
    items = $currentWorkflow
      ? $currentWorkflow.steps.map((step, index) => ({
          id: step.id,
          index,
        }))
      : [];
  }

  const sortableOptions: Sortable.Options = {
    animation: 150,
    ghostClass: "step-ghost",
    dragClass: "step-drag",
    // The remove button and option inputs can be used but do not start a drag.
    filter: ".longform-remove-step-button, input, textarea",
    preventOnFilter: false,
  };

  // Called when sorting ends an the item order has been updated.
  function itemOrderChanged(event: CustomEvent<StepItem[]>) {
    const newWorkflow = {
      ...$currentWorkflow,
      steps: event.detail.map(({ index }) => $currentWorkflow.steps[index]),
    };
    $workflows[currentWorkflowName] = newWorkflow;
  }

  // COMPILATION

  $: defaultCompileStatus = t("compileWillRun")(
    $currentWorkflow ? $currentWorkflow.steps.length : 0
  );

  function onCompileStatusChange(status: CompileStatus) {
    if (status.kind == "CompileStatusError") {
      compileStatus.innerText = t("compileError")(status.error);
      compileStatus.classList.add("compile-status-error");
      restoreDefaultStatusAfter(10000);
    } else if (status.kind == "CompileStatusStep") {
      compileStatus.innerText = t("compileProgress")(
        status.stepIndex + 1,
        status.totalSteps,
        formatStepKind(status.stepKind)
      );
    } else if (status.kind == "CompileStatusSuccess") {
      compileStatus.innerText = t("compileSuccess");
      compileStatus.classList.add("compile-status-success");
      restoreDefaultStatusAfter();
      new Notice(t("compileCompleteNotice"));
    } else {
      compileStatus.innerText = "default??";
    }
  }

  function restoreDefaultStatusAfter(ms: number = 3000) {
    setTimeout(() => {
      compileStatus.innerText = defaultCompileStatus;
      compileStatus.classList.remove("compile-status-error");
      compileStatus.classList.remove("compile-status-success");
    }, ms);
  }

  const compile: (
    draft: Draft,
    workflow: Workflow,
    kinds: CompileStepKind[],
    statusCallback: (status: CompileStatus) => void
  ) => Vault = getContext("compile");
  function doCompile() {
    compile(
      $selectedDraft,
      $currentWorkflow,
      calculatedKinds,
      onCompileStatusChange
    );
  }
</script>

{#if $selectedDraft}
  <div class="longform-compile-container">
    <div class="longform-workflow-picker-container">
      <div class="longform-workflow-picker">
        {#if workflowInputState !== "hidden"}
          <input
            type="text"
            placeholder={workflowInputState == "new"
              ? t("newWorkflowPlaceholder")
              : t("renameWorkflowPlaceholder")}
            bind:value={workflowInputValue}
            bind:this={workflowInput}
            on:keydown={(e) => {
              if (e.key === "Enter" && workflowInputValue.length > 0) {
                onWorkflowInputEnter();
              } else if (e.key === "Escape") {
                workflowInputValue = "";
                workflowInput.blur();
                workflowInputState = "hidden";
              }
            }}
            use:focusOnInit
          />
        {:else}
          {#if allWorkflowNames.length == 0}
            <span class="longform-hint">{t("noWorkflowsHint")}</span>
          {:else}
            <div class="select">
              <select
                id="longform-workflows"
                value={$selectedDraft.workflow}
                on:change={selectedWorkflow}
              >
                {#each allWorkflowNames as workflowOption}
                  <option value={workflowOption}
                    >{workflowNameText(workflowOption, allWorkflowNames)}</option
                  >
                {/each}
              </select>
            </div>
          {/if}
          <button
            class="clickable-icon options-button"
            title={t("workflowActions")}
            bind:this={workflowContextButton}
            on:click={() => {
              const rect = workflowContextButton.getBoundingClientRect();
              showCompileActionsMenu(
                rect.x,
                rect.y,
                // Without a name, the menu only offers to add a workflow.
                $workflows[currentWorkflowName]
                  ? workflowNameText(currentWorkflowName, allWorkflowNames)
                  : null,
                workflowAction
              );
            }}><Icon iconName="more-vertical" /></button
          >
        {/if}
      </div>
      {#if $workflows[currentWorkflowName]}
        <AutoTextArea
          placeholder={t("workflowDescriptionPlaceholder")}
          minRows={2}
          maxRows={5}
          value={workflowDescriptionText(
            $workflows[currentWorkflowName].description
          )}
          on:input={(e) => {
            $workflows[currentWorkflowName].description = e.target.value;
          }}
        />
      {/if}
    </div>
    {#if $workflows[currentWorkflowName]}
      <SortableList
        bind:items
        let:item
        {sortableOptions}
        on:orderChanged={itemOrderChanged}
        class="longform-sortable-step-list"
      >
        <CompileStepView
          ordinal={item.index + 1}
          step={$workflows[currentWorkflowName].steps[item.index]}
          on:removeStep={() => {
            const newWorkflow = {
              ...$currentWorkflow,
              steps: $currentWorkflow.steps.filter(
                (_e, index) => item.index !== index
              ),
            };
            $workflows[currentWorkflowName] = newWorkflow;
          }}
          calculatedKind={kindAtIndex(item.index)}
          error={errorAtIndex(item.index)}
        />
      </SortableList>
      <div class="add-step-container">
        {#if Object.keys($workflows).length > 0}
          <button on:click={addStep}>{t("addStep")}</button>
        {/if}
      </div>
    {/if}

    <ul class="longform-compile-instructions">
      <li>
        {t("compileHelpOrder")}
      </li>
      <li>
        <strong>{t("stepKindScene")}</strong> {t("compileHelpScene")}
      </li>
      <li>
        <strong>{t("stepKindJoin")}</strong> {t("compileHelpJoin")}
      </li>
      <li>
        <strong>{t("stepKindManuscript")}</strong> {t("compileHelpManuscript")}
      </li>
      <li>
        {t("compileHelpDrag")} <a href="https://github.com/kevboh/longform/blob/main/docs/COMPILE.md">{t("compileHelpDocs")}</a
      >
      </li>
    </ul>

    <div class="longform-compile-run-container">
      {#if $currentWorkflow && $currentWorkflow.steps.length > 0}
        <button
          class="compile-button"
          on:click={doCompile}
          disabled={validation.error !== WorkflowError.Valid}
          aria-label={workflowErrorText(validation.error)}>{t("compileButton")}</button
        >
        <span class="compile-status" bind:this={compileStatus}
          >{validation.error === WorkflowError.Valid
            ? defaultCompileStatus
            : workflowErrorText(validation.error)}</span
        >
      {/if}
    </div>
  </div>
{/if}

<style>
  .longform-compile-container {
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  .longform-workflow-picker-container {
    padding: var(--size-4-2);
    background: var(--background-primary);
    display: flex;
    flex-direction: column;
  }

  #longform-workflows {
    color: var(--text-accent);
    text-overflow: ellipsis;
  }

  .longform-workflow-picker {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: var(--size-4-2);
  }

  .longform-workflow-picker > input {
    width: 100%;
  }

  .longform-workflow-picker .longform-hint {
    font-size: 1em;
  }

  select {
    background-color: transparent;
    border: none;
    padding: var(--size-4-1) 0;
    margin: 0;
    font-family: inherit;
    font-size: inherit;
    cursor: inherit;
    line-height: inherit;
    outline: none;
    box-shadow: none;
  }

  .select {
    cursor: pointer;
    flex: 1;
    min-width: 0;
  }

  .select > select {
    color: var(--text-accent);
  }

  .select > select:hover {
    text-decoration: underline;
    color: var(--text-accent-hover);
  }

  .longform-compile-container :global(.longform-sortable-step-list) {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  .options-button {
    flex-shrink: 0;
  }

  .add-step-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
  }

  .add-step-container button {
    font-weight: bold;
    color: var(--text-accent);
  }

  .add-step-container button:hover {
    text-decoration: underline;
    color: var(--text-accent-hover);
  }

  .longform-compile-instructions {
    font-size: var(--font-smallest);
    padding: var(--size-4-4) var(--size-4-4) var(--size-4-1) var(--size-4-8);
    color: var(--text-muted);
    line-height: var(--line-height-normal);
  }
  
    .longform-compile-instructions li {
      margin-bottom: var(--size-4-1)
    }

    .longform-compile-instructions strong {
      color: var(--text-accent);
    }

  .compile-button {
    font-weight: bold;
    background-color: var(--interactive-accent);
    color: var(--text-on-accent);
  }

  .compile-button:hover {
    background-color: var(--interactive-accent-hover);
    color: var(--text-on-accent);
  }

  .compile-button:disabled {
    background-color: var(--interactive-normal);
    color: var(--text-muted);
  }

  .longform-compile-run-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: var(--size-4-3);
    margin-top: var(--size-4-4);
    padding-bottom: var(--size-4-2);
  }

  .longform-compile-run-container .compile-button {
    flex-shrink: 0;
  }

  .longform-compile-run-container .compile-status {
    color: var(--text-muted);
    font-size: var(--font-ui-smaller);
    line-height: var(--line-height-normal);
  }

  :global(.compile-status-error) {
    color: var(--text-error) !important;
  }

  :global(.compile-status-success) {
    color: var(--interactive-success) !important;
  }

  :global(.step-ghost) {
    background-color: var(--interactive-accent-hover);
    color: var(--text-on-accent);
  }
</style>
