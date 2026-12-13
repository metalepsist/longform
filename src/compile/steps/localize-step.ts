import { getLocale } from "src/i18n";
import { compileStepTranslations } from "src/i18n/compile-steps";
import type { CompileStep } from "./abstract-compile-step";

type DisplayText = { name: string; description: string };

/**
 * Copy a built-in step, with display text that looks up the current locale on
 * each read and falls back to the step's own English. Spreading the result keeps
 * this, since copies share its `description`; spreading `description` itself
 * would freeze the text. IDs, defaults, and option values are untouched. Not for
 * user scripts, which keep their authors' text.
 */
export function localizeStep(step: CompileStep): CompileStep {
  const { description } = step;
  const translation = () =>
    compileStepTranslations[getLocale()]?.[description.canonicalID];

  return {
    ...step,
    description: localizeText(
      {
        ...description,
        options: description.options.map((option) =>
          localizeText(option, () => translation()?.options?.[option.id])
        ),
      },
      translation
    ),
  };
}

function localizeText<T extends DisplayText>(
  source: T,
  translation: () => DisplayText | undefined
): T {
  return Object.defineProperties(
    { ...source },
    {
      name: { get: () => translation()?.name ?? source.name },
      description: {
        get: () => translation()?.description ?? source.description,
      },
    }
  );
}
