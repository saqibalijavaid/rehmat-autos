"use client";

import { useLang } from "./LangProvider";

/**
 * Marks anything the client has not confirmed. On the pitch it reads as a
 * quiet "Details coming soon" rather than a developer badge, so the page
 * looks finished; the question for the client stays in the code (children)
 * and the README, never invented on the page.
 */
export default function Todo({
  className = "",
}: {
  /** The question for the client. Kept for the README, not rendered. */
  children?: React.ReactNode;
  label?: string;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <span className={`text-[0.8rem] italic opacity-80 ${className}`}>{t.todo.comingSoon}</span>
  );
}
