import type { IconName } from "@/data/types";

/**
 * Hand-authored line icons, one per category. Deliberately schematic — they
 * read as workshop diagrams, not as a downloaded icon set, and no vehicle
 * manufacturer mark appears in any of them.
 *
 * All share a 24x24 box, 1.4 stroke, currentColor.
 */

const paths: Record<IconName, React.ReactNode> = {
  engine: (
    <>
      <path d="M3.5 10.5h2.2V8.2h4.1V6h5.4v2.2h2.1l1 2.3h2.2v5.3h-2.2v2.4H6.8v-2.4H3.5z" />
      <path d="M9.6 10.6v4.6M13.2 10.6v4.6M16.8 10.6v4.6" />
    </>
  ),
  suspension: (
    <>
      <path d="M12 2.6v3.1M12 18.3v3.1" />
      <path d="M8.6 3.2h6.8M8.6 20.8h6.8" />
      <path d="M8.9 6.1c2.8 0 2.8 2 6.2 2s3.4-2 .3-2M8.9 10c2.8 0 2.8 2 6.2 2s3.4-2 .3-2M8.9 14c2.8 0 2.8 2 6.2 2s3.4-2 .3-2" />
    </>
  ),
  sparkplug: (
    <>
      <path d="M10.4 2.8h3.2v3.6h-3.2z" />
      <path d="M9.4 6.4h5.2v2.3H9.4zM10.1 8.7h3.8v2.1h-3.8zM9.6 10.8h4.8v2.2H9.6z" />
      <path d="M11.3 13v5.1M11.3 18.1h2.4v3.1" />
    </>
  ),
  sensor: (
    <>
      <path d="M11 2.9h2.6l.5 3.3h-3.6z" />
      <path d="M9.6 6.2h5.4v3.1H9.6zM10.6 9.3h3.4v3.2h-3.4z" />
      <path d="M12.3 12.5v3.1" />
      <path d="M8.4 18.6c1.6-2 6.1-2 7.7 0" />
      <path d="M6.2 21.1c2.6-3.2 9.9-3.2 12.5 0" />
    </>
  ),
  injector: (
    <>
      <path d="M4 7.2h16v3.3H4z" />
      <path d="M7.4 10.5v3.1h2.3v4.1M14.6 10.5v3.1h2.3v4.1" />
      <path d="M7.1 18.5h3M14.3 18.5h3" />
      <path d="M12 4v3.2" />
    </>
  ),
  steering: (
    <>
      <path d="M2.8 10.6h18.4v3H2.8z" />
      <path d="M6.4 13.6v3.2h2.6M17.6 10.6V7.4h-2.6" />
      <path d="M8.2 17.4h2.2v2.4M13.6 6.6h2.2V4.2" />
      <path d="M9.6 10.8v2.6M14.4 10.8v2.6" />
    </>
  ),
  alternator: (
    <>
      <circle cx="11.4" cy="12" r="6.4" />
      <circle cx="11.4" cy="12" r="2.4" />
      <path d="M17.8 9.2h3.4v5.6h-3.4z" />
      <path d="M11.4 5.6v2M11.4 16.4v2M5 12h2M15.8 12h2" />
    </>
  ),
  exhaust: (
    <>
      <path d="M3 9h7.6l3.4 2.6v3.2H3z" />
      <path d="M14 10.6h5.1c1.1 0 1.9.8 1.9 1.8s-.8 1.8-1.9 1.8H14" />
      <path d="M5.4 9v5.8M8 9v5.8" />
      <path d="M3 17.6c1.4 0 1.4 1.6 2.8 1.6s1.4-1.6 2.8-1.6" />
    </>
  ),
};

export default function PartIcon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
