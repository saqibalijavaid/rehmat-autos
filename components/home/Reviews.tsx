"use client";

import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";

/**
 * Deliberately empty slots.
 *
 * We do not write testimonials. Inventing a customer and a quote is the
 * fastest way to lose a client's trust in a demo, and real Google reviews are
 * a Phase 2 integration — so these three cards say exactly what they are.
 */
export default function Reviews() {
  const { t } = useLang();

  return (
    <Section tone="white">
      <SectionHead eyebrow={t.home.reviews.eyebrow} title={t.home.reviews.title} />

      <div className="mt-9 grid gap-4 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="hatch flex min-h-[11rem] flex-col border border-dashed border-line-strong p-5"
          >
            <span
              className="self-start border border-flag/40 bg-flag-bg px-2 py-1 font-display text-[0.6rem] font-bold tracking-[0.12em] text-flag uppercase"
            >
              {t.home.reviews.placeholderLabel}
            </span>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-navy-500">
              {t.home.reviews.placeholderBody}
            </p>
            <div className="mt-auto flex items-center gap-2.5 pt-5">
              <span className="h-8 w-8 shrink-0 border border-line-strong bg-surface-2" aria-hidden="true" />
              <span className="h-2.5 w-24 bg-surface-3" aria-hidden="true" />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-6 max-w-2xl border-s-2 border-teal-500/50 bg-surface-2 py-3 ps-4 text-[0.84rem] leading-relaxed text-navy-500">
        {t.home.reviews.note}
      </p>
    </Section>
  );
}
