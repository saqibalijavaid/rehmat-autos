"use client";

import { useLang } from "../LangProvider";
import { Container } from "../ui";

/** Four guarantees, hairline-separated. The first thing below the fold. */
export default function TrustStrip() {
  const { t } = useLang();

  const items = [
    t.home.trust.nonRepair,
    t.home.trust.roadTest,
    t.home.trust.workshop,
    t.home.trust.delivery,
  ];

  return (
    <div className="border-b border-line bg-surface-2">
      <Container className="py-5 sm:py-6">
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-[0.82rem] leading-snug text-navy-600">
              <Tick className="h-4 w-4 shrink-0 text-teal-500" />
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

function Tick({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.8 8.6 6 11.8l7.2-7.6" />
    </svg>
  );
}
