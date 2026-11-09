"use client";

import PartFinder from "../PartFinder";
import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";

export default function FinderSection() {
  const { t } = useLang();
  return (
    <Section id="part-finder" tone="grey">
      <SectionHead
        eyebrow={t.home.finder.eyebrow}
        title={t.home.finder.title}
        lead={t.home.finder.body}
      />
      <div className="mt-9">
        <PartFinder />
      </div>
    </Section>
  );
}
