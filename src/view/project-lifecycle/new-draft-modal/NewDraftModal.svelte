<script lang="ts">
  import { normalizePath, Setting } from "obsidian";
  import { draftTitle } from "src/model/draft-utils";
  import { selectedDraft } from "src/model/stores";
  import type { Draft } from "src/model/types";
  import { t } from "src/i18n";

  import { getContext, onMount } from "svelte";

  let title: string;
  let copyScenes = false;
  let checkboxContainer: HTMLElement;

  let showSceneToggle = false;
  $: {
    showSceneToggle = $selectedDraft && $selectedDraft.format === "scenes";
  }

  let valid = false;
  let draftPath: string;
  const regex = /[:\\\/]/;
  $: {
    valid = title && !regex.test(title);
    if (valid && $selectedDraft) {
      if ($selectedDraft.format === "scenes") {
        const parent = $selectedDraft.vaultPath
          .split("/")
          .slice(0, -2)
          .join("/");
        draftPath = normalizePath(`${parent}/${title}/Index.md`);
      } else {
        const parent = $selectedDraft.vaultPath
          .split("/")
          .slice(0, -1)
          .join("/");
        draftPath = normalizePath(`${parent}/${title}.md`);
      }
    }
  }

  onMount(() => {
    new Setting(checkboxContainer)
      .setName(t("copyScenes"))
      .setDesc(t("copyScenesDesc"))
      .addToggle((cb) => {
        cb.setValue(copyScenes);
        cb.onChange((value) => {
          copyScenes = value;
        });
      });
  });

  const createDraft: (
    newVaultPath: string,
    draft: Draft,
    draftTitle: string,
    copyScenes: boolean
  ) => Promise<void> = getContext("createDraft");
  function onCreateDraft() {
    createDraft(draftPath, $selectedDraft, title, copyScenes);
  }
</script>

<div>
  <p>
    {t("newDraftDesc")}
  </p>
  <div class="draft-title-container">
    <label for="longform-new-draft-title">{t("newDraftName")}</label>
    <input
      id="longform-new-draft-title"
      type="text"
      placeholder={t("newDraftNamePlaceholder")}
      bind:value={title}
      on:keydown={(e) => {
        if (e.key === "Enter") {
          onCreateDraft();
        }
      }}
    />
  </div>
  <div bind:this={checkboxContainer} hidden={!showSceneToggle} />
  <div>
    {#if valid && $selectedDraft}
      <p>
        {t("newDraftSummary").lead}{#if copyScenes}
          <b>&nbsp;{t("newDraftSummary").copied}</b>{/if}
        {t("newDraftSummary").from}
        <span class="source-path">{draftTitle($selectedDraft)}</span>{t(
          "newDraftSummary"
        ).at}
        <span class="target-path">{draftPath}</span>
      </p>
      <div class="draft-creation-container">
        <button type="button" on:click={onCreateDraft}>{t("create")}</button>
      </div>
    {/if}
  </div>
</div>

<style>
  .draft-title-container {
    margin-bottom: var(--size-4-4);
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

  .source-path {
    color: var(--text-muted);
  }

  .target-path {
    color: var(--text-accent);
  }

  .draft-creation-container {
    display: flex;
    flex-direction: row;
    justify-content: end;
  }

  .draft-creation-container button {
    font-weight: bold;
    background-color: var(--interactive-accent);
    color: var(--text-on-accent);
    margin: 0;
  }
</style>
