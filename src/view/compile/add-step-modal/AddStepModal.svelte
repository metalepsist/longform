<script lang="ts">
  import {
    selectedDraft,
    workflows,
    currentWorkflow,
    userScriptSteps,
  } from "src/model/stores";
  import { getContext } from "svelte";
  import { t } from "src/i18n";
  import { clickOnEnterOrSpace } from "src/view/keyboard";

  import { BUILTIN_STEPS } from "../../../compile/steps";
  import type {
    CompileStep,
    Workflow,
  } from "../../../compile/steps/abstract-compile-step";
  import {
    explainStepKind,
    formatStepKind,
  } from "../../../compile/steps/abstract-compile-step";

  const close: () => void = getContext("close");
  function onStepClick(step: CompileStep) {
    // Inject the current epoch into the step ID to allow
    // multiple same-typed steps.
    const newWorkflow: Workflow = {
      ...$currentWorkflow,
      steps: [
        ...($currentWorkflow as Workflow).steps,
        { ...step, id: `${step.id}-${Date.now()}` },
      ],
    } as Workflow;
    const currentWorkflowName = $selectedDraft.workflow;
    $workflows[currentWorkflowName] = newWorkflow;
    close();
  }
</script>

<div class="longform-add-step-modal-contents">
  <p>
    {t("addStepModalDesc")}
  </p>

  <h2>{t("builtInSteps")}</h2>
  <div class="longform-steps-grid">
    {#each BUILTIN_STEPS as step}
      <div
        class="longform-compile-step"
        role="button"
        tabindex="0"
        on:click={() => onStepClick(step)}
        on:keydown={clickOnEnterOrSpace}
      >
        <h3>{step.description.name}</h3>
        <div class="longform-step-pill-container">
          {#each step.description.availableKinds as kind}
            <span class="longform-step-kind-pill" title={explainStepKind(kind)}
              >{formatStepKind(kind)}</span
            >
          {/each}
          <p>{step.description.description}</p>
        </div>
      </div>
    {/each}
  </div>
  {#if $userScriptSteps}
    <h2>{t("userScriptSteps")}</h2>
    <div class="longform-steps-grid">
      {#each $userScriptSteps as step}
        <div
          class="longform-compile-step"
          role="button"
          tabindex="0"
          on:click={() => onStepClick(step)}
          on:keydown={clickOnEnterOrSpace}
        >
          <h3>{step.description.name}</h3>
          <div class="longform-step-pill-container">
            {#each step.description.availableKinds as kind}
              <span
                class="longform-step-kind-pill"
                title={explainStepKind(kind)}>{formatStepKind(kind)}</span
              >
            {/each}
            <p>{step.description.description}</p>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</div>

<style>
  .longform-add-step-modal-contents {
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  h2 {
    font-size: var(--font-ui-medium);
    color: var(--text-muted);
  }

  .longform-steps-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr));
    gap: var(--size-4-3);
    grid-auto-rows: auto;
  }

  .longform-compile-step {
    cursor: pointer;
    grid-column: auto;
    grid-row: auto;
    background-color: var(--background-secondary);
    border: var(--border-width) solid var(--background-modifier-border);
    border-radius: var(--radius-m);
    padding: var(--size-4-3);
  }

  .longform-compile-step:hover {
    border-color: var(--text-accent);
  }

  .longform-compile-step:focus-visible {
    box-shadow: 0 0 0 2px var(--background-modifier-border-focus);
  }

  .longform-compile-step h3 {
    padding: 0;
    margin: 0 0 var(--size-4-2);
    font-size: var(--font-ui-medium);
  }

  .longform-compile-step p {
    margin: var(--size-4-2) 0 0;
    font-size: var(--font-ui-small);
    line-height: var(--line-height-normal);
    color: var(--text-muted);
  }

  .longform-compile-step .longform-step-kind-pill {
    background-color: var(--tag-background);
    color: var(--text-normal);
    border-radius: var(--radius-l);
    font-size: var(--font-smallest);
    font-weight: bold;
    padding: var(--size-4-1) var(--size-4-2);
    margin-right: var(--size-4-1);
    height: var(--size-4-5);
  }
</style>
