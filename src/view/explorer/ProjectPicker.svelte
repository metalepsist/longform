<script lang="ts">
  import {
    projects,
    selectedDraftVaultPath,
    selectedProjectHasMultipleDrafts,
    selectedProject,
    selectedDraft,
  } from "../../model/stores";
  import { getContext } from "svelte";
  import { draftTitle } from "src/model/draft-utils";
  import { latestDraft } from "src/model/draft-sort";
  import { Keymap, type PaneType } from "obsidian";
  import { t } from "src/i18n";
  import { clickOnEnterOrSpace } from "src/view/keyboard";

  const openFileAtPath: (path: string, paneType: PaneType | boolean) => void =
    getContext("onSceneClick");

  // Map current projects to options for select element
  let projectOptions: string[] = [];
  $: {
    projectOptions = Object.keys($projects);
  }

  let draftOptions: { path: string; title: string }[] = [];
  $: {
    draftOptions = $selectedProject
      ? $selectedProject.map((d) => ({
          path: d.vaultPath,
          title: draftTitle(d),
        }))
      : [];
  }

  // Add some indirection around project picking to make sure that selecting a project
  // with multiple drafts picks the latest draft by default, and doesn't try to select
  // the previous draft on a new project.
  function projectSelected(event: Event) {
    // @ts-ignore
    const title = event.target.value;
    if ($selectedDraft && title === $selectedDraft.title) {
      return;
    }
    const newProject = $projects[title];
    let draftPath: string;
    if (newProject && newProject.length > 1) {
      draftPath = latestDraft(newProject)!.vaultPath;
    } else {
      draftPath = newProject[0].vaultPath;
      if (newProject[0].format === "single") {
        openFileAtPath(draftPath, false);
      }
    }
    $selectedDraftVaultPath = draftPath;
  }

  function onDraftClick(e: MouseEvent) {
    openFileAtPath($selectedDraft.vaultPath, Keymap.isModEvent(e));
  }
</script>

<div id="project-picker-container">
  {#if projectOptions.length > 0}
    <div id="project-picker">
      <div class="select" id="select-projects">
        <select
          name="projects"
          class="dropdown"
          value={$selectedDraft ? $selectedDraft.title : projectOptions[0]}
          on:change={projectSelected}
        >
          {#each projectOptions as projectOption}
            <option class="projectOption" value={projectOption}
              >{projectOption}</option
            >
          {/each}
        </select>
      </div>
      {#if $selectedProjectHasMultipleDrafts}
        <div class="select" id="select-drafts">
          <select name="drafts" class="dropdown" bind:value={$selectedDraftVaultPath}>
            {#each draftOptions as draftOption}
              <option value={draftOption.path}>{draftOption.title}</option>
            {/each}
          </select>
        </div>
      {/if}
    </div>
    {#if $selectedDraft}
      <div
        class="current-draft-path"
        role="button"
        tabindex="0"
        on:click={(e) => onDraftClick(e)}
        on:keydown={clickOnEnterOrSpace}
      >
        {$selectedDraft.vaultPath}
      </div>
    {/if}
  {:else}
    <p>
      {t("noProjectsHint")}
      <code>{t("createLongformProject")}.</code>
    </p>
  {/if}
</div>

<style>
  #project-picker-container {
    margin-bottom: var(--size-4-2);
  }

  select {
    background-color: transparent;
    border: var(--input-border-width) solid var(--background-modifier-border);
    border-radius: var(--input-radius);
    padding: var(--size-4-2) var(--size-4-8) var(--size-4-2) var(--size-4-3);
    text-overflow: ellipsis;
    width: 100%;
    height: 100%;
    font-family: inherit;
    font-size: var(--font-ui-large);
    cursor: inherit;
    line-height: inherit;
    outline: none;
    box-shadow: none;
  }

  .select > select:hover {
    color: var(--text-normal);
    background-color: var(--background-modifier-hover);
    box-shadow: 0 0 0 2px var(--background-modifier-border-focus);
    border-color: var(--background-modifier-border-focus);
    transition:
      box-shadow 0.15s ease-in-out,
      border 0.15s ease-in-out;
  }

  .current-draft-path {
    color: var(--text-muted);
    font-size: var(--font-smallest);
    padding: var(--size-4-1) var(--size-4-3);
    word-break: keep-all;
    overflow-wrap: anywhere;
  }

  .current-draft-path:hover {
    color: var(--text-accent);
    cursor: pointer;
  }

  .current-draft-path:focus-visible {
    border-radius: var(--radius-s);
    box-shadow: 0 0 0 2px var(--background-modifier-border-focus);
  }

  #select-drafts {
    margin-top: var(--size-4-1);
  }
</style>
