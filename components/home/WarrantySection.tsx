"use client";

import Todo from "../Todo";
import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";
import { site } from "@/data/site";
import { warranties } from "@/data/warranty";

export default function WarrantySection() {
  const { t, L } = useLang();

  return (
    <Section tone="grey">
      <SectionHead eyebrow={t.home.warranty.eyebrow} title={t.home.warranty.title} />

      <div className="mt-9 grid gap-4 lg:grid-cols-3">
        {warranties.map((w) => (
          <div key={w.id} className="border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
              <h3 className="text-[0.95rem] leading-snug font-semibold">
                {L(w.title)}
              </h3>
            </div>
            <p className="mt-3 text-[0.88rem] leading-relaxed text-navy-500">{L(w.body)}</p>
            {w.needsClient ? (
              <p className="mt-4">
                <Todo>{t.common.toConfirm}</Todo>
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-4 border border-line bg-surface p-5 sm:p-6">
        <h3 className="eyebrow">{t.home.warranty.deliveryTitle}</h3>
        <div className="mt-3 grid gap-3 text-[0.88rem] leading-relaxed text-navy-500 sm:grid-cols-2">
          <p>{L(site.delivery.lahore)}</p>
          <p>{L(site.delivery.other)}</p>
        </div>
      </div>
    </Section>
  );
}

function ShieldIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10 2.2 3.6 4.4v5.1c0 3.6 2.6 6.8 6.4 8.3 3.8-1.5 6.4-4.7 6.4-8.3V4.4z" />
      <path d="M7.2 10.1 9.3 12.2l3.8-4.1" />
    </svg>
  );
}
