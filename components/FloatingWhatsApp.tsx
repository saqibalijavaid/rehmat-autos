"use client";

import { useLang } from "./LangProvider";
import { WhatsAppIcon } from "./ui";
import { generalEnquiry } from "@/lib/whatsapp";

/**
 * Persistent WhatsApp action. Sits above the thumb on a phone and shrinks to a
 * circle once the page is scrolled, so it never covers content for long.
 */
export default function FloatingWhatsApp() {
  const { t, lang, dir } = useLang();

  return (
    <a
      href={generalEnquiry(lang)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floating.aria}
      className={`fixed bottom-5 z-40 inline-flex min-h-[3.25rem] items-center gap-2.5 rounded-xs bg-wa px-4 text-navy-900 transition-colors duration-150 ease-out-soft hover:bg-wa-dark ${
        dir === "rtl" ? "left-4" : "right-4"
      }`}
      style={{ boxShadow: "0 6px 20px -6px rgba(15, 24, 43, 0.45)" }}
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="text-[0.875rem] font-semibold">
        {t.floating.label}
      </span>
    </a>
  );
}
