import type { Lang, Localized } from "../types";
import en, { type Dictionary } from "./en";
import ur from "./ur";

export const dictionaries: Record<Lang, Dictionary> = { en, ur };

export const languages: { id: Lang; label: string; dir: "ltr" | "rtl" }[] = [
  { id: "en", label: "English", dir: "ltr" },
  { id: "ur", label: "اردو", dir: "rtl" },
];

export const defaultLang: Lang = "en";

export function dict(lang: Lang): Dictionary {
  return dictionaries[lang] ?? dictionaries[defaultLang];
}

export function dirFor(lang: Lang): "ltr" | "rtl" {
  return lang === "ur" ? "rtl" : "ltr";
}

/** Reads one side of a bilingual data value. */
export function pick(value: Localized, lang: Lang): string {
  return value[lang] ?? value[defaultLang];
}

export type { Dictionary };
