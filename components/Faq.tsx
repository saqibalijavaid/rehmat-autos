"use client";

import { useLang } from "./LangProvider";
import Todo from "./Todo";
import { faqs } from "@/data/faq";

/**
 * Native <details> — keyboard accessible, works without JS, and costs nothing
 * on a slow phone.
 */
export default function Faq() {
  const { t, L } = useLang();

  return (
    <div className="border-t border-line">
      {faqs.map((item) => (
        <details key={item.id} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start gap-4 py-4 pe-1">
            <span
              className="flex-1 text-[0.95rem] leading-snug font-semibold text-navy-800 group-hover:text-teal-700"
            >
              {L(item.question)}
            </span>
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-line-strong text-navy-500 transition-colors group-hover:border-teal-500 group-hover:text-teal-700"
              aria-hidden="true"
            >
              <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                <path d="M7 2v10" className="transition-opacity group-open:opacity-0" />
                <path d="M2 7h10" />
              </svg>
            </span>
          </summary>
          <div className="pb-5 pe-10">
            <p className="text-[0.9rem] leading-relaxed text-navy-500">{L(item.answer)}</p>
            {item.needsClient ? (
              <p className="mt-3">
                <Todo>{t.common.toConfirm}</Todo>
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}
