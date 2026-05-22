import {
  App,
  debounce,
  normalizePath,
  PluginSettingTab,
  Setting,
} from "obsidian";
import type { Unsubscriber } from "svelte/store";
import { get } from "svelte/store";

import type LongformPlugin from "../../main";
import { pluginSettings, userScriptSteps } from "src/model/stores";
import { FolderSuggest } from "./folder-suggest";
import { DEFAULT_SESSION_FILE } from "src/model/types";
import { FileSuggest } from "./file-suggest";
import { syncSceneIndices } from "src/model/store-vault-sync";
import { t } from "src/i18n";

export class LongformSettingsTab extends PluginSettingTab {
  plugin: LongformPlugin;
  private unsubscribeUserScripts: Unsubscriber;
  private unsubscribeSettings: Unsubscriber;
  private stepsSummary: HTMLElement;
  private stepsList: HTMLUListElement;

  constructor(app: App, plugin: LongformPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const settings = get(pluginSettings);

    const { containerEl } = this;

    containerEl.empty();

    new Setting(containerEl).setName(t("headingComposition")).setHeading();
    new Setting(containerEl).setName(t("newSceneTemplate")).addSearch((cb) => {
      new FileSuggest(this.app, cb.inputEl);
      cb.setPlaceholder(t("newSceneTemplatePlaceholder"))
        .setValue(settings.sceneTemplate)
        .onChange((v) => {
          pluginSettings.update((s) => ({
            ...s,
            sceneTemplate: v,
          }));
        });
    });
    containerEl.createEl("p", { cls: "setting-item-description" }, (el) => {
      el.innerHTML = t("newSceneTemplateDesc");
    });

    new Setting(containerEl)
      .setName(t("showSceneNumbers"))
      .setDesc(t("showSceneNumbersDesc"))
      .addToggle((cb) => {
        cb.setValue(settings.numberScenes);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({
            ...s,
            numberScenes: value,
          }));
        });
      });

    new Setting(containerEl)
      .setName(t("writeSceneIndex"))
      .setDesc(t("writeSceneIndexDesc"))
      .addToggle((toggle) => {
        toggle.setValue(settings.writeProperty);
        toggle.onChange((value) => {
          pluginSettings.update((settings) => ({
            ...settings,
            writeProperty: value,
          }));
          if (value) {
            syncSceneIndices(this.app);
          }
        });
      });

    new Setting(containerEl).setName(t("headingCompile")).setHeading();

    new Setting(containerEl)
      .setName(t("userScriptFolder"))
      .setDesc(t("userScriptFolderDesc"))
      .addSearch((cb) => {
        new FolderSuggest(this.app, cb.inputEl);
        cb.setPlaceholder(t("userScriptFolderPlaceholder"))
          .setValue(settings.userScriptFolder)
          .onChange((v) => {
            pluginSettings.update((s) => ({
              ...s,
              userScriptFolder: v,
            }));
          });
      });

    this.stepsSummary = containerEl.createSpan();
    this.stepsList = containerEl.createEl("ul", {
      cls: "longform-settings-user-steps",
    });
    this.unsubscribeUserScripts = userScriptSteps.subscribe((steps) => {
      if (steps && steps.length > 0) {
        this.stepsSummary.innerText = t("stepsLoaded")(steps.length);
      } else {
        this.stepsSummary.innerText = t("noStepsLoaded");
      }
      if (this.stepsList) {
        this.stepsList.empty();
        if (steps) {
          steps.forEach((s) => {
            const stepEl = this.stepsList.createEl("li");
            stepEl.createSpan({
              text: s.description.name,
              cls: "longform-settings-user-step-name",
            });
            stepEl.createSpan({
              text: `(${s.description.canonicalID})`,
              cls: "longform-settings-user-step-id",
            });
          });
        }
      }
    });
    containerEl.createEl("p", { cls: "setting-item-description" }, (el) => {
      el.innerHTML = t("userScriptFolderFooter");
    });

    new Setting(containerEl).setName(t("headingWordCounts")).setHeading();
    new Setting(containerEl)
      .setName(t("countUnit"))
      .setDesc(t("countUnitDesc"))
      .addDropdown((cb) => {
        cb.addOption("words", t("countUnitWords"));
        cb.addOption("chars-with-spaces", t("countUnitCharsWithSpaces"));
        cb.addOption("chars-no-spaces", t("countUnitCharsNoSpaces"));
        cb.setValue(settings.countUnit ?? "words");
        cb.onChange((value: "words" | "chars-with-spaces" | "chars-no-spaces") => {
          pluginSettings.update((s) => ({ ...s, countUnit: value }));
        });
      });
    new Setting(containerEl)
      .setName(t("showWordCountInStatusBar"))
      .setDesc(t("showWordCountInStatusBarDesc"))
      .addToggle((cb) => {
        cb.setValue(settings.showWordCountInStatusBar);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({
            ...s,
            showWordCountInStatusBar: value,
          }));
        });
      });

    new Setting(containerEl).setName(t("headingGoal")).setHeading();
    new Setting(containerEl)
      .setName(t("sessionGoalName")(settings.countUnit ?? "words"))
      .setDesc(t("sessionWordCountGoalDesc"))
      .addText((cb) => {
        cb.setValue(settings.sessionGoal.toString());
        cb.onChange((value) => {
          const numberValue = +value;
          if (numberValue && numberValue > 0) {
            pluginSettings.update((s) => ({ ...s, sessionGoal: numberValue }));
          }
        });
      });
    new Setting(containerEl)
      .setName(t("goalAppliesTo"))
      .setDesc(t("goalAppliesToDesc"))
      .addDropdown((cb) => {
        cb.addOption("all", t("goalAllProjects"));
        cb.addOption("project", t("goalEachProject"));
        cb.addOption("note", t("goalEachScene"));
        cb.setValue(settings.applyGoalTo);
        cb.onChange((value: "all" | "project" | "note") => {
          pluginSettings.update((s) => ({ ...s, applyGoalTo: value }));
        });
      });
    new Setting(containerEl)
      .setName(t("notifyOnGoalReached"))
      .addToggle((cb) => {
        cb.setValue(settings.notifyOnGoal);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({ ...s, notifyOnGoal: value }));
        });
      });
    new Setting(containerEl)
      .setName(t("countDeletionsAgainstGoal"))
      .setDesc(t("countDeletionsAgainstGoalDesc"))
      .addToggle((cb) => {
        cb.setValue(settings.countDeletionsForGoal);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({
            ...s,
            countDeletionsForGoal: value,
          }));
        });
      });

    new Setting(containerEl).setName(t("headingSession")).setHeading();
    new Setting(containerEl)
      .setName(t("startNewSessionEachDay"))
      .setDesc(t("startNewSessionEachDayDesc"))
      .addToggle((cb) => {
        cb.setValue(settings.startNewSessionEachDay);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({
            ...s,
            startNewSessionEachDay: value,
          }));
        });
      });
    new Setting(containerEl)
      .setName(t("sessionsToKeep"))
      .setDesc(t("sessionsToKeepDesc"))
      .addText((cb) => {
        cb.setValue(settings.keepSessionCount.toString());
        cb.onChange((value) => {
          const numberValue = +value;
          if (numberValue && numberValue > 0) {
            pluginSettings.update((s) => ({
              ...s,
              keepSessionCount: numberValue,
            }));
          }
        });
      });
    new Setting(containerEl)
      .setName(t("storeSessionData"))
      .setDesc(t("storeSessionDataDesc"))
      .addDropdown((cb) => {
        cb.addOption("data", t("sessionStorageWithSettings"));
        cb.addOption("plugin-folder", t("sessionStoragePluginFolder"));
        cb.addOption("file", t("sessionStorageVaultFile"));
        cb.setValue(settings.sessionStorage);
        cb.onChange((value: "data" | "plugin-folder" | "file") => {
          pluginSettings.update((s) => ({ ...s, sessionStorage: value }));
        });
      });

    const updateSessionFile = debounce((value: string) => {
      // Normalize file to end in .json
      let fileName = value;
      if (!fileName || fileName.length === 0) {
        fileName = DEFAULT_SESSION_FILE;
      }
      fileName = normalizePath(fileName);
      if (!fileName.endsWith(".json")) {
        fileName = `${fileName}.json`;
      }
      pluginSettings.update((s) => ({ ...s, sessionFile: fileName }));
    }, 1000);

    const sessionFileStorageSettings = new Setting(containerEl)
      .setName(t("sessionStorageFile"))
      .setDesc(t("sessionStorageFileDesc"))
      .addText((cb) => {
        cb.setPlaceholder(DEFAULT_SESSION_FILE);
        cb.setValue(settings.sessionFile ?? DEFAULT_SESSION_FILE);
        cb.onChange(updateSessionFile);
      });
    sessionFileStorageSettings.settingEl.style.display = "none";

    this.unsubscribeSettings = pluginSettings.subscribe((settings) => {
      sessionFileStorageSettings.settingEl.style.display =
        settings.sessionStorage === "file" ? "flex" : "none";
    });

    new Setting(containerEl).setName(t("headingTroubleshooting")).setHeading();

    new Setting(containerEl)
      .setName(t("waitForSync"))
      .setDesc(t("waitForSyncDesc"))
      .addToggle((cb) => {
        cb.setValue(settings.waitForSync);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({
            ...s,
            waitForSync: value,
          }));
        });
      });

    new Setting(containerEl)
      .setName(t("enableFallbackWait"))
      .setDesc(t("enableFallbackWaitDesc"))
      .addToggle((cb) => {
        cb.setValue(settings.fallbackWaitEnabled);
        cb.onChange((value) => {
          pluginSettings.update((s) => ({
            ...s,
            fallbackWaitEnabled: value,
          }));
        });
      });

    new Setting(containerEl)
      .setName(t("fallbackWaitTime"))
      .setDesc(t("fallbackWaitTimeDesc"))
      .addText((cb) => {
        cb.setValue(settings.fallbackWaitTime.toString());
        cb.onChange((value) => {
          const numberValue = parseInt(value);
          if (!isNaN(numberValue) && numberValue > 0) {
            pluginSettings.update((s) => ({
              ...s,
              fallbackWaitTime: numberValue,
            }));
          }
        });
      });

    new Setting(containerEl).setName(t("headingCredits")).setHeading();

    containerEl.createEl("p", {}, (el) => {
      el.innerHTML = t("creditsAuthor");
    });
    containerEl.createEl("p", {}, (el) => {
      el.innerHTML = t("creditsRepo");
    });
    containerEl.createEl("p", {}, (el) => {
      el.innerHTML = t("creditsIcon");
    });
  }

  hide(): void {
    this.unsubscribeUserScripts();
    this.unsubscribeSettings();
  }
}
