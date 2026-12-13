import type { CommandBuilder } from "./types";
import { t } from "src/i18n";

export const startNewSession: CommandBuilder = (plugin) => ({
  id: "longform-start-new-session",
  name: t("commandStartNewSession"),
  callback: () => {
    plugin.writingSessionTracker.startNewSession();
  },
});
