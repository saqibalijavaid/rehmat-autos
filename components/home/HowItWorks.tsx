"use client";

import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";

export default function HowItWorks() {
  const { t } = useLang();

  const steps = [
    { n: 1, title: t.home.how.step1Title, body: t.home.how.step1Body },
    { n: 2, title: t.home.how.step2Title, body: t.home.how.step2Body },
    { n: 3, title: t.home.how.step3Title, body: t.home.how.step3Body },
  ];

  return (
    <Section tone="white">
      <SectionHead eyebrow={t.home.how.eyebrow} title={t.home.how.title} />

      <ol className="mt-9 grid gap-px border border-line bg-line lg:grid-cols-3">
        {steps.map((s) => (
          <li key={s.n} className="bg-surface p-6 sm:p-7">
            <span
              className="latin block font-display text-[2rem] leading-none font-bold text-teal-500/35"
            >
              {String(s.n).padStart(2, "0")}
            </span>
            <h3 className="fluid-h3 mt-4">
              {s.title}
            </h3>
            <p className="mt-2.5 text-[0.88rem] leading-relaxed text-navy-500">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
