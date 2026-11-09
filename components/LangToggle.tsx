"use client";

import { useLang } from "./LangProvider";

/**
 * Two-state language switch. Both labels are always visible so an Urdu reader
 * can find it without reading English first.
 */
export default function LangToggle({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { lang, setLang } = useLang();

  const base =
    "px-2.5 py-1 text-[0.72rem] font-semibold transition-colors duration-150 ease-out-soft";
  const inactive =
    tone === "light"
      ? "text-navy-200 hover:text-white"
      : "text-navy-400 hover:text-navy-700";
  const active = tone === "light" ? "bg-teal-700 text-white" : "bg-navy-700 text-white";
  const frame = tone === "light" ? "border-white/20" : "border-line-strong";

  return (
    <div
      className={`inline-flex items-center overflow-hidden rounded-xs border ${frame}`}
      role="group"
      aria-label="Language / زبان"
    >
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={`${base} ${lang === "en" ? active : inactive}`}
      >
        EN
      </button>
      <span className={`h-4 w-px ${tone === "light" ? "bg-white/20" : "bg-line-strong"}`} />
      <button
        type="button"
        onClick={() => setLang("ur")}
        aria-pressed={lang === "ur"}
        className={`${base} font-urdu ${lang === "ur" ? active : inactive}`}
      >
        اردو
      </button>
    </div>
  );
}
