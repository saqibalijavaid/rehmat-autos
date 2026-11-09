"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { dict, defaultLang, dirFor, pick, type Dictionary } from "@/data/i18n";
import type { Lang, Localized } from "@/data/types";

const STORAGE_KEY = "rehmat-autos:lang";

type LangContextValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: Dictionary;
  /** Reads a bilingual value from /data in the current language. */
  L: (value: Localized) => string;
  setLang: (lang: Lang) => void;
  toggle: () => void;
};

const LangContext = createContext<LangContextValue | null>(null);

/* ---------------------------------------------------------------------------
   localStorage treated as what it is — an external store.
   Reading it through useSyncExternalStore means the server snapshot is always
   English (so the prerendered HTML is stable and crawlable), the stored choice
   is picked up on hydration, and a change in one tab reaches the others.
   --------------------------------------------------------------------------- */

const listeners = new Set<() => void>();

function readStored(): Lang {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "ur" ? "ur" : "en";
  } catch {
    /* private mode, blocked storage — English is a fine fallback */
    return defaultLang;
  }
}

function writeStored(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore — the choice just will not persist */
  }
  for (const listener of listeners) listener();
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readStored, () => defaultLang);

  // Keep the document in step. A one-way DOM update, which is what effects are for.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dirFor(lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => writeStored(next), []);

  const value = useMemo<LangContextValue>(() => {
    const t = dict(lang);
    return {
      lang,
      dir: dirFor(lang),
      t,
      L: (v: Localized) => pick(v, lang),
      setLang,
      toggle: () => setLang(lang === "en" ? "ur" : "en"),
    };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
