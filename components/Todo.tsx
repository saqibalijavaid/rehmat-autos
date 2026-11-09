"use client";

import { useLang } from "./LangProvider";

/**
 * Visible placeholder for anything the client has not confirmed.
 *
 * It is deliberately loud. In a demo these read as "this is where your real
 * data goes", and they make it impossible to ship an invented value by
 * accident — nothing on this site is a guess dressed up as a fact.
 */
export default function Todo({
  children,
  label,
  className = "",
}: {
  /** The question for the client, or our best guess shown as unconfirmed. */
  children: React.ReactNode;
  label?: string;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <span
      className={`inline-flex flex-wrap items-center gap-1.5 rounded-xs border border-dashed border-flag/45 bg-flag-bg px-2 py-1 text-[0.8rem] text-flag ${className}`}
      title={t.common.toConfirm}
    >
      <span
        className="font-display text-[0.6rem] font-bold tracking-[0.12em] uppercase"
        aria-label={t.todo.aria}
      >
        {label ?? t.todo.badge}
      </span>
      <span>{children}</span>
    </span>
  );
}
