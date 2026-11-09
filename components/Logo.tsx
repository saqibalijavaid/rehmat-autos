/**
 * Text wordmark + teal diamond, echoing the diamond on the client's flyer.
 *
 * TODO (client): replace with the real logo file once supplied. Everything is
 * drawn here in SVG/CSS, so swapping in an <Image> means editing this one file.
 */

export function DiamondMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
    >
      {/* Outer diamond */}
      <path d="M16 1.8 30.2 16 16 30.2 1.8 16 16 1.8Z" fill="currentColor" />
      {/* Inner cut-out, drawn rather than stacked so it works on any background */}
      <path
        d="M16 7.6 24.4 16 16 24.4 7.6 16 16 7.6Z"
        stroke="var(--color-navy-700)"
        strokeWidth="1.6"
        fill="none"
        opacity="0.55"
      />
      <path d="M16 12.3 19.7 16 16 19.7 12.3 16 16 12.3Z" fill="var(--color-navy-700)" opacity="0.9" />
    </svg>
  );
}

type LogoProps = {
  /** "light" for the navy header/footer, "dark" for white backgrounds. */
  tone?: "light" | "dark";
  /** Shows the secondary line under the wordmark. */
  withSecondary?: boolean;
  className?: string;
};

export default function Logo({ tone = "light", withSecondary = false, className = "" }: LogoProps) {
  const wordmark = tone === "light" ? "text-white" : "text-navy-800";
  const secondary = tone === "light" ? "text-navy-200" : "text-navy-400";

  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <DiamondMark className="h-7 w-7 shrink-0 text-teal-500" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.95rem] font-bold tracking-[0.13em] whitespace-nowrap ${wordmark}`}
        >
          REHMAT AUTOS
        </span>
        {withSecondary ? (
          <span className={`mt-1 text-[0.6rem] tracking-[0.09em] uppercase ${secondary}`}>
            Faizan Auto Parts
          </span>
        ) : null}
      </span>
    </span>
  );
}
