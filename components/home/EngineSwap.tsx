"use client";

import { useLang } from "../LangProvider";
import Reveal from "../Reveal";
import { ButtonAnchor, Section, SectionHead, WhatsAppIcon } from "../ui";
import { swapOptions, swapPackages, swapProcess } from "@/data/swap";
import { swapEnquiry } from "@/lib/whatsapp";

/**
 * Two packages side by side, then where the work happens, then the process.
 * The Urdu line sits in the section regardless of the active language —
 * customers here read Urdu and the client asked for it to be present.
 */
export default function EngineSwap() {
  const { t, L, lang } = useLang();

  return (
    <Section id="engine-swap" tone="navy">
      <SectionHead
        eyebrow={t.home.swap.eyebrow}
        title={t.home.swap.title}
        lead={t.home.swap.body}
        tone="light"
      />

      {/* Urdu copy, always shown. */}
      <p
        dir="rtl"
        lang="ur"
        className="mt-6 max-w-2xl border-s-2 border-teal-400/60 ps-4 font-urdu text-[0.95rem] leading-[2.2] text-teal-100"
      >
        {t.home.swap.urduLine}
      </p>

      {/* Packages */}
      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        {swapPackages.map((pkg, i) => (
          <Reveal key={pkg.id} delay={i * 60}>
            <div
              className={`flex h-full flex-col border p-6 sm:p-7 ${
                pkg.recommended ? "border-teal-400/70 bg-navy-800" : "border-white/15 bg-navy-800/50"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="fluid-h3 text-white">
                  {L(pkg.name)}
                </h3>
                {pkg.recommended ? (
                  <span
                    className="shrink-0 border border-teal-400/60 px-2 py-1 font-display text-[0.62rem] font-semibold tracking-[0.12em] whitespace-nowrap text-teal-300 uppercase"
                  >
                    {t.home.swap.recommended}
                  </span>
                ) : null}
              </div>

              <p className="mt-3 text-[0.88rem] leading-relaxed text-navy-200">{L(pkg.tagline)}</p>

              <p className="eyebrow-light mt-6">{t.home.swap.includes}</p>
              <ul className="mt-3 space-y-2">
                {pkg.includes.map((item) => (
                  <li key={item.en} className="flex items-start gap-2.5 text-[0.88rem] text-navy-100">
                    <span className="mt-[0.5em] inline-block h-1.5 w-1.5 shrink-0 bg-teal-400" aria-hidden="true" />
                    {L(item)}
                  </li>
                ))}
              </ul>

              {pkg.excludes ? (
                <>
                  <p className="eyebrow-light mt-6">{t.home.swap.notIncluded}</p>
                  <ul className="mt-3 space-y-2">
                    {pkg.excludes.map((item) => (
                      <li key={item.en} className="flex items-start gap-2.5 text-[0.88rem] text-navy-300">
                        <span className="mt-[0.55em] inline-block h-px w-3 shrink-0 bg-navy-400" aria-hidden="true" />
                        {L(item)}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
                {/* No figures. The client quotes per car. */}
                <span className="text-[0.9rem] font-semibold text-white">
                  {t.home.swap.price}
                </span>
                <ButtonAnchor
                  href={swapEnquiry(L(pkg.name), lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="wa"
                >
                  <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
                  {t.home.swap.askPackage}
                </ButtonAnchor>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Where the work happens */}
      <h3 className="eyebrow-light mt-14">{t.home.swap.optionsTitle}</h3>
      <div className="mt-4 grid gap-px bg-white/12 sm:grid-cols-2">
        {swapOptions.map((opt) => (
          <div key={opt.id} className="bg-navy-700 p-5">
            <h4 className="text-[0.95rem] font-semibold text-white">
              {L(opt.title)}
            </h4>
            <p className="mt-2 text-[0.86rem] leading-relaxed text-navy-200">{L(opt.body)}</p>
          </div>
        ))}
      </div>

      {/* Process */}
      <h3 className="eyebrow-light mt-14">{t.home.swap.processTitle}</h3>
      <ol className="mt-4 grid gap-px bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
        {swapProcess.map((step) => (
          <li key={step.step} className="bg-navy-700 p-5">
            <span
              className="latin block font-display text-[1.75rem] leading-none font-bold text-teal-400/70"
            >
              {String(step.step).padStart(2, "0")}
            </span>
            <h4 className="mt-3 text-[0.92rem] font-semibold text-white">
              {L(step.title)}
            </h4>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-navy-200">{L(step.body)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
