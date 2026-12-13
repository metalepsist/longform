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

<div>
  <div class="switch-container">
    <button
      type="button"
      class:selected={type === "scenes"}
      on:click={() => {
        type = "scenes";
      }}>{t("formatMulti")}</button
    >
    <button
      type="button"
      class:selected={type === "single"}
      on:click={() => {
        type = "single";
      }}>{t("formatSingle")}</button
    >
  </div>
  <div>
    {#if type === "scenes"}
      <p>
        {t("multiSceneIntro").before}<i>{t("multiSceneIntro").term}</i>{t(
          "multiSceneIntro"
        ).after}
      </p>
      <p>
        {t("multiSceneFolderDesc")}
      </p>
    {:else}
      <p>
        {t("singleSceneIntro").before}<i>{t("singleSceneIntro").term}</i>{t(
          "singleSceneIntro"
        ).after}
      </p>
    {/if}
  </div>
  <div>
    <label for="longform-new-project-title">{t("projectTitle")}</label>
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
  <div>
    {#if valid}
      <p class="create-project-prompt">
        {t("newProjectSummary").before}<b
          >{t(type === "scenes" ? "multiSceneIntro" : "singleSceneIntro")
            .term}</b
        >{t("newProjectSummary").after}
        <span class="target-path">{draftPath}</span>
      </p>
      <div class="project-creation-container">
        <button type="button" on:click={onCreateProject}>{t("create")}</button>
      </div>
    {/if}
  </div>
</div>

<style>
  .switch-container {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
  }

  .switch-container button {
    margin: 0;
    font-weight: bold;
  }

  .switch-container button:first-child {
    border-radius: var(--radius-s) 0 0 var(--radius-s);
  }

  .switch-container button:last-child {
    border-radius: 0 var(--radius-s) var(--radius-s) 0;
  }

  .switch-container button.selected {
    background-color: var(--interactive-accent);
    color: var(--text-on-accent);
  }

  .switch-container button {
    box-shadow: var(--input-shadow);
  }

  .target-path {
    color: var(--text-accent);
  }

  label {
    font-weight: bold;
    color: var(--text-muted);
    display: block;
    font-size: var(--font-smallest);
  }

  input[type="text"] {
    width: 100%;
    font-size: var(--h2-size);
    height: var(--size-4-12);
    padding: var(--size-4-2);
  }

  .project-creation-container {
    display: flex;
    flex-direction: row;
    justify-content: end;
  }

  .project-creation-container button {
    font-weight: bold;
    background-color: var(--interactive-accent);
    color: var(--text-on-accent);
    margin: 0;
  }
</style>
