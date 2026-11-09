"use client";

import { useLang } from "../LangProvider";
import { DiamondMark } from "../Logo";
import { ButtonAnchor, Container, WhatsAppIcon } from "../ui";
import { site } from "@/data/site";
import { generalEnquiry } from "@/lib/whatsapp";

/**
 * Navy, typographic, and photo-free on purpose — a stock engine bay that
 * obviously is not their shop would undercut the whole pitch. The texture is a
 * 44px hairline grid drawn in CSS.
 */
export default function Hero() {
  const { t, lang } = useLang();

  return (
    <section className="relative overflow-hidden bg-navy-700">
      <div className="rule-grid absolute inset-0" aria-hidden="true" />
      {/* Single teal hairline, bottom edge — the only flourish. */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-teal-500/40" aria-hidden="true" />

      <Container className="relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="flex items-center gap-2.5">
              <DiamondMark className="h-3.5 w-3.5 text-teal-400" />
              <span className="eyebrow-light">{t.home.hero.eyebrow}</span>
            </p>

            <h1 className="fluid-h1 mt-5 text-white">
              {t.home.hero.title}
            </h1>

            {/* No .latin wrapper — the Urdu string is Urdu, and forcing LTR
                on it reverses the word order. The bidi algorithm handles the
                Latin runs ("660cc–1800cc") inside it correctly on its own. */}
            <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-teal-100 sm:text-[1.0625rem]">
              {t.home.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonAnchor href="#part-finder" tone="teal" className="px-6">
                {t.home.hero.findPart}
              </ButtonAnchor>
              <ButtonAnchor
                href={generalEnquiry(lang)}
                target="_blank"
                rel="noopener noreferrer"
                tone="wa"
                className="px-6"
              >
                <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
                {t.home.hero.whatsapp}
              </ButtonAnchor>
            </div>

            <p className="mt-5 max-w-md text-[0.84rem] leading-relaxed text-navy-300">
              {t.home.hero.note}
            </p>
          </div>

          {/* Spec panel instead of a hero image. Reads as a parts-counter board. */}
          <dl className="divide-y divide-white/10 border-y border-white/15 lg:border lg:border-white/15">
            {[
              { label: t.home.hero.spec.makes, value: site.coverage.makes.join(" · "), latin: true },
              { label: t.home.hero.spec.engineRange, value: site.coverage.engineRange, latin: true },
              { label: t.home.hero.spec.modelYears, value: site.coverage.yearRange, latin: true },
              { label: t.home.hero.spec.condition, value: t.home.hero.spec.conditionValue, latin: false },
              { label: t.home.hero.spec.workshop, value: t.home.hero.spec.workshopValue, latin: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-6 py-4 lg:px-5"
              >
                <dt className="shrink-0 text-[0.78rem] tracking-wide text-navy-300">{row.label}</dt>
                <dd className={`text-end text-[0.84rem] text-white ${row.latin ? "latin" : ""}`}>
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
