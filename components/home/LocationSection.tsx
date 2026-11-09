"use client";

import MapPanel from "../MapPanel";
import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";
import { site } from "@/data/site";

export default function LocationSection() {
  const { t, L } = useLang();

  return (
    <Section id="location" tone="grey">
      <div className="grid gap-9 lg:grid-cols-[1fr_1.3fr] lg:items-start lg:gap-12">
        <div>
          <SectionHead
            eyebrow={t.home.location.eyebrow}
            title={t.home.location.title}
            lead={t.home.location.body}
          />
          <dl className="mt-7 divide-y divide-line border-y border-line">
            <div className="flex items-baseline justify-between gap-6 py-3.5">
              <dt className="text-[0.78rem] text-navy-400">{t.common.hours}</dt>
              <dd className="text-end text-[0.85rem] text-navy-700">{L(site.hours.whatsapp)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-6 py-3.5">
              <dt className="text-[0.78rem] text-navy-400">{t.common.byAppointment}</dt>
              <dd className="text-end text-[0.85rem] text-navy-700">{L(site.hours.shop)}</dd>
            </div>
          </dl>
        </div>

        <MapPanel title={t.home.location.mapTitle} />
      </div>
    </Section>
  );
}
