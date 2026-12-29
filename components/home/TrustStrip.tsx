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
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {items.map((item) => (
            <li
              key={item}
              className="text-[0.88rem] leading-snug font-semibold text-navy-700 lg:border-s lg:border-line lg:px-5 lg:first:border-s-0 lg:first:ps-0"
            >
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
