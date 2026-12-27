<script lang="ts">
  import { normalizePath, type TFolder } from "obsidian";
  import { getContext } from "svelte";
  import { t } from "src/i18n";

  export let parent: TFolder;
  let type: "scenes" | "single" = "scenes";

  let title: string;
  let valid = false;
  let draftPath: string;
  const regex = /[:\\\/]/;
  $: {
    valid = title && !regex.test(title);
    if (valid) {
      if (type === "scenes") {
        draftPath = normalizePath(`${parent.path}/${title}/Index.md`);
      } else {
        draftPath = normalizePath(`${parent.path}/${title}.md`);
      }
    }
  }

  const createProject: (
    format: "scenes" | "single",
    title: string,
    path: string
  ) => Promise<void> = getContext("createProject");
  function onCreateProject() {
    createProject(type, title, draftPath);
  }
</script>

<div class="new-project">
  <fieldset role="radiogroup">
    <legend class="field-label">{t("projectTypeLegend")}</legend>
    <div class="type-options">
      <label class="type-option">
        <input
          type="radio"
          name="longform-new-project-type"
          value="scenes"
          aria-labelledby="longform-type-scenes-name"
          aria-describedby="longform-type-scenes-desc longform-type-scenes-detail"
          bind:group={type}
        />
        <span class="type-card">
          <span class="type-header">
            <span class="type-name" id="longform-type-scenes-name"
              >{t("formatMulti")}</span
            >
            <!-- Several pages in order, bound along one edge. -->
            <svg viewBox="0 0 44 22" width="44" height="22" aria-hidden="true">
              <rect x="1" y="1" width="11" height="15" rx="1.5" />
              <rect x="16.5" y="1" width="11" height="15" rx="1.5" />
              <rect x="32" y="1" width="11" height="15" rx="1.5" />
              <path d="M1 20.5H43" />
            </svg>
          </span>
          <span class="type-desc" id="longform-type-scenes-desc"
            >{t("formatMultiDesc")}</span
          >
        </span>
      </label>
      <label class="type-option">
        <input
          type="radio"
          name="longform-new-project-type"
          value="single"
          aria-labelledby="longform-type-single-name"
          aria-describedby="longform-type-single-desc longform-type-single-detail"
          bind:group={type}
        />
        <span class="type-card">
          <span class="type-header">
            <span class="type-name" id="longform-type-single-name"
              >{t("formatSingle")}</span
            >
            <!-- One page that holds all of the text. -->
            <svg viewBox="0 0 16 22" width="16" height="22" aria-hidden="true">
              <rect x="1" y="1" width="14" height="19.5" rx="1.5" />
              <path d="M4.5 6.5H11.5M4.5 10.5H11.5M4.5 14.5H9" />
            </svg>
          </span>
          <span class="type-desc" id="longform-type-single-desc"
            >{t("formatSingleDesc")}</span
          >
        </span>
      </label>
    </div>
    <!-- Both details share one grid cell, so switching type never moves the options. -->
    <div class="type-details">
      <p id="longform-type-scenes-detail" class:shown={type === "scenes"}>
        {t("multiSceneDetail")}
      </p>
      <p id="longform-type-single-detail" class:shown={type === "single"}>
        {t("singleSceneDetail")}
      </p>
    </div>
  </fieldset>
  <div>
    <label class="field-label" for="longform-new-project-title"
      >{t("projectTitle")}</label
    >
    <input
      id="longform-new-project-title"
      type="text"
      placeholder={t("newProjectTitlePlaceholder")}
      bind:value={title}
      on:keydown={(e) => {
        if (e.key === "Enter") {
          onCreateProject();
        }
      }}
    />
  </div>
  {#if valid}
    <div class="project-creation-container">
      <p class="create-project-prompt">
        {t("newProjectSummary").before}<b
          >{t(type === "scenes" ? "multiSceneTerm" : "singleSceneTerm")}</b
        >{t("newProjectSummary").after}
        <span class="target-path">{draftPath}</span>
      </p>
      <button type="button" class="mod-cta" on:click={onCreateProject}
        >{t("create")}</button
      >
    </div>
  {/if}
</div>

<style>
  /* Korean lines break between words; a long unbroken word may still split. */
  .new-project {
    display: flex;
    flex-direction: column;
    gap: var(--size-4-6);
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  .new-project p {
    margin: 0;
  }

  fieldset {
    min-width: 0;
    margin: 0;
    padding: 0;
    border: none;
  }

  .field-label {
    display: block;
    margin-bottom: var(--size-4-2);
    padding: 0;
    color: var(--text-muted);
    font-size: var(--font-ui-smaller);
    font-weight: var(--font-semibold);
  }

  /* Two columns that stack when the modal is too narrow for both. */
  .type-options {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
    gap: var(--size-4-3);
  }

  .type-option {
    position: relative;
    display: flex;
    cursor: pointer;
  }

  .type-option input {
    position: absolute;
    /* Centered on the header row, inside the card's border and padding. */
    top: calc(
      var(--border-width) + var(--size-4-4) +
        (var(--size-4-6) - var(--checkbox-size)) / 2
    );
    inset-inline-start: calc(var(--border-width) + var(--size-4-4));
    margin: 0;
    cursor: inherit;
  }

  .type-card {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: var(--size-4-2);
    min-width: 0;
    padding: var(--size-4-4);
    border: var(--border-width) solid var(--background-modifier-border);
    border-radius: var(--radius-m);
  }

  .type-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--size-4-2);
    height: var(--size-4-6);
    padding-inline-start: calc(var(--checkbox-size) + var(--size-4-2));
  }

  .type-name {
    color: var(--text-normal);
    font-size: var(--font-ui-medium);
    font-weight: var(--font-semibold);
  }

  .type-desc,
  .type-details,
  .create-project-prompt {
    color: var(--text-muted);
    font-size: var(--font-ui-small);
    line-height: var(--line-height-normal);
  }

  .type-card svg {
    flex-shrink: 0;
    fill: none;
    stroke: var(--text-faint);
    stroke-width: 1.5;
    stroke-linecap: round;
  }

  .type-option:hover .type-card {
    border-color: var(--background-modifier-border-focus);
  }

  .type-option:active .type-card {
    background-color: var(--background-modifier-hover);
  }

  .type-option input:checked + .type-card {
    border-color: var(--interactive-accent);
    background-color: var(--background-modifier-active-hover);
  }

  .type-option input:checked + .type-card svg {
    stroke: var(--interactive-accent);
  }

  /* The ring goes around the whole option instead of the small radio. */
  .type-option input:focus-visible {
    box-shadow: none;
  }

  .type-option input:focus-visible + .type-card {
    outline: 2px solid var(--interactive-accent);
    outline-offset: 2px;
  }

  .type-details {
    display: grid;
    margin-top: var(--size-4-3);
  }

  .type-details p {
    grid-area: 1 / 1;
    visibility: hidden;
  }

  .type-details p.shown {
    visibility: visible;
  }

  input[type="text"] {
    width: 100%;
    font-size: var(--h2-size);
    height: var(--size-4-12);
    padding: var(--size-4-2) var(--size-4-3);
  }

  .project-creation-container {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: flex-end;
    gap: var(--size-4-4);
  }

  .create-project-prompt {
    flex: 1 1 14rem;
    min-width: 0;
  }

  .create-project-prompt b {
    font-weight: var(--font-semibold);
  }

  .target-path {
    display: block;
    color: var(--text-normal);
  }

  .project-creation-container button {
    margin: 0;
  }
</style>
