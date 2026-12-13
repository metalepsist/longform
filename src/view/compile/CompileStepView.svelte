<script lang="ts">
  // @ts-nocheck
  import {
    type CompileStep,
    CompileStepKind,
    CompileStepOptionType,
    explainStepKind,
    formatStepKind,
    PLACEHOLDER_MISSING_STEP,
  } from "src/compile/steps/abstract-compile-step";
  import { createEventDispatcher } from "svelte";
  import Icon from "../components/Icon.svelte";
  import { t } from "src/i18n";

  export let step: CompileStep;
  export let ordinal: number;
  export let calculatedKind: CompileStepKind | null;
  export let error: string | null;

  const dispatch = createEventDispatcher();

  function removeStep() {
    dispatch("removeStep");
  }
</script>

<div class="longform-compile-step">
  {#if step.description.canonicalID === PLACEHOLDER_MISSING_STEP.description.canonicalID}
    <div class="longform-compile-step-title-outer">
      <div class="longform-compile-step-title-container">
        <h4>{t("invalidStep")}</h4>
      </div>
      <button
        class="clickable-icon longform-remove-step-button"
        aria-label={t("removeStep")(t("invalidStep"))}
        on:click={removeStep}><Icon iconName="x" /></button
      >
    </div>
    <div class="longform-compile-step-error-container">
      <p class="longform-compile-step-error">
        {t("invalidStepDesc")}
      </p>
    </div>
  {:else}
    <div class="longform-compile-step-title-outer">
      <div class="longform-compile-step-title-container">
        <h4><span class="longform-compile-step-number">{ordinal}</span>{step.description.name}</h4>
        {#if calculatedKind !== null}
          <div
            class="longform-step-kind-pill"
            title={explainStepKind(calculatedKind)}
          >
            {formatStepKind(calculatedKind)}
          </div>
        {/if}
      </div>
      <button
        class="clickable-icon longform-remove-step-button"
        aria-label={t("removeStep")(step.description.name)}
        on:click={removeStep}><Icon iconName="x" /></button
      >
    </div>
    <p class="longform-compile-step-description">
      {step.description.description}
    </p>
    {#if step.description.options.length > 0}
      <div class="longform-compile-step-options">
        <div>
          {#each step.description.options as option}
            <div class="longform-compile-step-option">
              {#if option.type === CompileStepOptionType.Text}
                <label for={step.id + "-" + option.id}>{option.name}</label>
                <input
                  id={step.id + "-" + option.id}
                  type="text"
                  placeholder={option.default.replace(/\n/g, "\\n")}
                  bind:value={step.optionValues[option.id]}
                />
              {:else if option.type === CompileStepOptionType.MultilineText}
                <label for={step.id + "-" + option.id}>{option.name}</label>
                <textarea
                  id={step.id + "-" + option.id}
                  placeholder="key: value"
                  bind:value={step.optionValues[option.id]}
                />
              {:else}
                <div class="longform-compile-step-checkbox-container">
                  <input
                    id={step.id + "-" + option.id}
                    type="checkbox"
                    bind:checked={step.optionValues[option.id]}
                  />
                  <label for={step.id + "-" + option.id}>{option.name}</label>
                </div>
              {/if}
              <p class="longform-compile-step-option-description">
                {option.description}
              </p>
            </div>
          {/each}
        </div>
      </div>
    {/if}
    {#if error}
      <div class="longform-compile-step-error-container">
        <p class="longform-compile-step-error">{error}</p>
      </div>
    {/if}
  {/if}
</div>

<style>
  .longform-compile-step {
    background-color: var(--background-primary);
    border: 1px solid var(--background-modifier-border);
    border-radius: var(--radius-s);
    padding: 0;
    margin: var(--size-4-4) 0;
  }

  .longform-compile-step-title-outer {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
    background-color: var(--background-modifier-border);
  }

  .longform-compile-step-title-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    flex-wrap: wrap;
    font-size: var(--font-ui-smaller);
  }

  .longform-compile-step-title-container h4 {
    display: inline-block;
    margin: var(--size-4-1) var(--size-4-2) var(--size-4-1) 0;
    padding: 0 0 0 var(--size-4-6);
  }

  .longform-compile-step-title-container .longform-step-kind-pill {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: var(--tag-background);
    color: var(--text-normal);
    border-radius: var(--radius-l);
    font-size: var(--font-smallest);
    font-weight: bold;
    padding: var(--size-4-1) var(--size-4-2);
    margin-right: var(--size-4-1);
    height: var(--h1-line-height);
  }

  .longform-compile-step-number {
    color: var(--text-faint);
    display: inline-block;
    width: var(--size-4-6);
    margin-left: calc(var(--size-4-6) * -1);
    padding-left: var(--size-4-1);
    font-size: var(--font-ui-smaller);
  }

  .longform-remove-step-button {
    --icon-size: var(--icon-s);
    --icon-stroke: var(--icon-s-stroke-width);
    flex-shrink: 0;
    margin: var(--size-2-1);
    padding: var(--size-2-2);
  }

  .longform-remove-step-button:hover,
  .longform-remove-step-button:focus-visible {
    color: var(--text-error);
  }

  .longform-compile-step p {
    margin: 0;
    line-height: var(--line-height-normal);
  }

  .longform-compile-step-description {
    font-size: var(--font-smallest);
    color: var(--text-muted);
    padding: var(--size-4-2) var(--size-4-3) var(--size-4-2) var(--size-4-6);
  }

    .longform-compile-step-description .solo {
      padding-right: var(--size-4-6);
    }

  .longform-compile-step-options {
    padding: var(--size-4-1) 0 var(--size-4-3);
  }

  .longform-compile-step-options > div {
    margin: 0 var(--size-4-3) 0 var(--size-4-6);
  }

  .longform-compile-step-option {
    margin: 0 0 var(--size-4-4) 0;
  }

  .longform-compile-step-option:last-child {
    margin-bottom: 0;
  }

  .longform-compile-step-option label {
    display: block;
    font-weight: 600;
    font-size: var(--font-smallest);
    margin-bottom: var(--size-4-1);
  }

  .longform-compile-step-checkbox-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    margin-bottom: var(--size-2-1);
  }

  .longform-compile-step-checkbox-container label {
    margin: 0;
  }

  .longform-compile-step-checkbox-container
    + .longform-compile-step-option-description {
    padding-left: calc(var(--checkbox-size) + var(--size-4-2));
  }

  .longform-compile-step-option input[type="text"] {
    margin: 0 0 var(--size-4-1) 0;
    width: 100%;
  }

  .longform-compile-step-option textarea {
    color: var(--text-accent);
    margin: 0 0 var(--size-4-1) 0;
    width: 100%;
    resize: vertical;
  }

  .longform-compile-step-option input[type="checkbox"] {
    margin: 0 var(--size-4-2) 0 0;
  }

  .longform-compile-step-option input:focus {
    color: var(--text-accent-hover);
  }

  .longform-compile-step-option-description {
    font-size: var(--font-smallest);
    color: var(--text-muted);
  }

  .longform-compile-step-error-container {
    padding: var(--size-4-2) var(--size-4-3) var(--size-4-2) var(--size-4-6);
  }

  .longform-compile-step-error {
    color: var(--text-error);
    font-size: var(--font-smallest);
  }
</style>