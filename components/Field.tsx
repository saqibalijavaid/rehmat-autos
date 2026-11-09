"use client";

import type { ComponentProps, ReactNode } from "react";

/** Shared form shell. Labels are always visible — no placeholder-as-label. */

const controlBase =
  "w-full min-h-[2.875rem] border border-line-strong bg-surface px-3 text-[0.925rem] text-navy-700 rounded-xs transition-colors duration-150 ease-out-soft hover:border-navy-300 focus:border-teal-500 focus:outline-none disabled:bg-surface-3 disabled:text-navy-400";

export function FieldLabel({
  htmlFor,
  children,
  hint,
}: {
  htmlFor: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-baseline justify-between gap-2 text-[0.78rem] font-semibold tracking-wide text-navy-600"
    >
      <span>{children}</span>
      {hint ? <span className="text-[0.7rem] font-normal text-navy-400">{hint}</span> : null}
    </label>
  );
}

export function Select({ className = "", ...rest }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select {...rest} className={`${controlBase} appearance-none pe-9 ${className}`} />
      <svg
        viewBox="0 0 16 16"
        className="pointer-events-none absolute inset-y-0 end-3 my-auto h-3.5 w-3.5 text-navy-400"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 6.5 8 10.5 12 6.5" />
      </svg>
    </div>
  );
}

export function Input({ className = "", ...rest }: ComponentProps<"input">) {
  return <input {...rest} className={`${controlBase} ${className}`} />;
}

export function Textarea({ className = "", ...rest }: ComponentProps<"textarea">) {
  return <textarea {...rest} className={`${controlBase} min-h-[6rem] py-2.5 ${className}`} />;
}

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-[0.78rem] text-flag">
      {children}
    </p>
  );
}
