import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Shared primitives. Hairline rules and flat fills — no shadows, no gradients. */

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-[76rem] px-5 sm:px-7 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  tone = "white",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "grey" | "navy";
}) {
  const bg =
    tone === "navy" ? "bg-navy-700 text-navy-100" : tone === "grey" ? "bg-surface-2" : "bg-surface";
  return (
    <section id={id} className={`${bg} py-14 sm:py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p className={`${tone === "light" ? "eyebrow-light" : "eyebrow"} ${className}`}>{children}</p>
  );
}

/** Eyebrow + heading + optional lead, with the hairline rule the site leans on. */
export function SectionHead({
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "start",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: "dark" | "light";
  align?: "start" | "center";
  className?: string;
}) {
  const head = tone === "light" ? "text-white" : "text-navy-800";
  const body = tone === "light" ? "text-navy-200" : "text-navy-500";
  const rule = tone === "light" ? "bg-teal-400/50" : "bg-teal-500/55";
  return (
    <div className={`${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2 className={`fluid-h2 mt-2.5 ${head}`}>
        {title}
      </h2>
      <span
        className={`mt-4 block h-px w-12 ${rule} ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {lead ? <p className={`mt-4 text-[0.95rem] leading-relaxed ${body}`}>{lead}</p> : null}
    </div>
  );
}

type ButtonTone = "teal" | "navy" | "wa" | "ghost" | "ghost-light";

/**
 * Every filled tone clears 4.5:1 against its own label.
 *
 *   teal   — the #1A9BB5 brand accent is only 3.28:1 against white, so filled
 *            buttons use teal-600/700 and #1A9BB5 stays the accent colour for
 *            the diamond, rules and eyebrows on dark.
 *   wa     — #25D366 is kept exactly as WhatsApp's brand green, because
 *            instant recognition is the entire point of the button. White on
 *            it is 1.98:1, so the label and icon are navy-900 instead (8.9:1).
 */
const toneClasses: Record<ButtonTone, string> = {
  teal: "bg-teal-600 text-white hover:bg-teal-700 border-teal-600 hover:border-teal-700",
  navy: "bg-navy-700 text-white hover:bg-navy-800 border-navy-700 hover:border-navy-800",
  wa: "bg-wa text-navy-900 hover:bg-wa-dark border-wa hover:border-wa-dark",
  ghost: "bg-transparent text-navy-700 border-line-strong hover:border-navy-400 hover:bg-surface-2",
  "ghost-light": "bg-transparent text-white border-white/35 hover:border-white/70 hover:bg-white/8",
};

/**
 * Minimum 44px tall everywhere — most of this traffic is a thumb on a phone.
 */
const buttonBase =
  "inline-flex min-h-[2.875rem] items-center justify-center gap-2 border px-5 text-[0.9rem] font-semibold rounded-xs transition-colors duration-150 ease-out-soft disabled:cursor-not-allowed disabled:opacity-45";

export function ButtonLink({
  tone = "teal",
  className = "",
  children,
  ...rest
}: { tone?: ButtonTone } & ComponentProps<typeof Link>) {
  return (
    <Link
      {...rest}
      className={`${buttonBase} ${toneClasses[tone]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  tone = "teal",
  className = "",
  children,
  ...rest
}: { tone?: ButtonTone } & ComponentProps<"a">) {
  return (
    <a {...rest} className={`${buttonBase} ${toneClasses[tone]} ${className}`}>
      {children}
    </a>
  );
}

export function Button({
  tone = "teal",
  className = "",
  children,
  ...rest
}: { tone?: ButtonTone } & ComponentProps<"button">) {
  return (
    <button {...rest} className={`${buttonBase} ${toneClasses[tone]} ${className}`}>
      {children}
    </button>
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m0 1.67c2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24-1.46 0-2.9-.39-4.15-1.13l-.3-.18-3.1.82.83-3.04-.19-.31a8.19 8.19 0 0 1-1.26-4.4c0-4.54 3.7-8.24 8.17-8.24m-3.6 4.1c-.17 0-.45.06-.69.32-.24.26-.91.89-.91 2.17s.93 2.52 1.06 2.69c.13.17 1.8 2.88 4.44 3.92 2.19.86 2.64.69 3.11.65.47-.04 1.53-.63 1.75-1.24.21-.61.21-1.13.15-1.24-.07-.11-.24-.17-.5-.3-.26-.13-1.53-.76-1.77-.84-.24-.09-.41-.13-.59.13-.17.26-.67.87-.82 1.04-.15.17-.3.2-.56.07-.26-.13-1.1-.41-2.1-1.3-.78-.69-1.3-1.55-1.45-1.81-.15-.26-.02-.4.11-.53.13-.13.26-.3.39-.46.13-.15.19-.26.28-.43.09-.17.04-.33-.02-.46-.07-.13-.59-1.42-.8-1.94-.21-.5-.42-.44-.59-.44z" />
    </svg>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
