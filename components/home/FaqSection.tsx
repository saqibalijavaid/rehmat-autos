"use client";

import Faq from "../Faq";
import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";

export default function FaqSection() {
  const { t } = useLang();
  return (
    <Section id="faq" tone="white">
      <div className="grid gap-9 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
        <SectionHead eyebrow={t.home.faq.eyebrow} title={t.home.faq.title} />
        <div>
          <Faq />
        </div>
      </div>
    </Section>
  );
}
