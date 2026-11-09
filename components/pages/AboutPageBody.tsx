"use client";

import Image from "next/image";
import PageHeader from "./PageHeader";
import Todo from "../Todo";
import { useLang } from "../LangProvider";
import { ButtonAnchor, Section, SectionHead, WhatsAppIcon } from "../ui";
import { site } from "@/data/site";
import { generalEnquiry, telLink } from "@/lib/whatsapp";

export default function AboutPageBody() {
  const { t, L, lang } = useLang();

  return (
    <>
      <PageHeader title={t.about.title} lead={t.about.lead} crumb={t.nav.about} />

      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div>
            <SectionHead title={t.about.storyTitle} />
            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-navy-600">
              <p>{t.about.story1}</p>
              <p>{t.about.story2}</p>
              <p>{t.about.story3}</p>
            </div>

            <h2 className="fluid-h3 mt-12">
              {t.about.ganjTitle}
            </h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-navy-600">{t.about.ganjBody}</p>
          </div>

          {/* Photo slots at fixed ratios, so real photos need no layout work. */}
          <div>
            <div className="relative aspect-4/3 overflow-hidden border border-line bg-surface-2">
              <Image
                src="/images/shop/shop-front.svg"
                alt="Placeholder for a photo of the shop front in Bilal Ganj"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="relative aspect-4/3 overflow-hidden border border-line bg-surface-2">
                <Image
                  src="/images/shop/workshop-bay.svg"
                  alt="Placeholder for a photo of the workshop bay"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-4/3 overflow-hidden border border-line bg-surface-2">
                <Image
                  src="/images/shop/engines-on-stand.svg"
                  alt="Placeholder for a photo of engines on stands"
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            </div>
            <p className="mt-3">
              <Todo>{t.about.photoNote}</Todo>
            </p>
          </div>
        </div>
      </Section>

      <Section tone="grey">
        <div className="grid gap-9 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <SectionHead title={t.about.teamTitle} />

          <div>
            <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
              {site.contacts.map((c) => (
                <li key={c.id} className="bg-surface p-5">
                  <p className="text-[0.95rem] font-semibold text-navy-800">
                    {c.name}
                  </p>
                  <p className="mt-1 text-[0.82rem] text-navy-500">{L(c.role)}</p>
                  <a
                    href={telLink(c.tel)}
                    className="latin mt-3 inline-block text-[0.9rem] text-teal-700 underline decoration-teal-500/40 underline-offset-4 hover:decoration-teal-700"
                  >
                    {c.display}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="eyebrow mt-9">{t.about.hoursTitle}</h2>
            <dl className="mt-3 divide-y divide-line border-y border-line">
              <div className="flex flex-wrap items-baseline justify-between gap-3 py-3.5">
                <dt className="text-[0.85rem] text-navy-600">{L(site.hours.calls)}</dt>
                <dd>
                  <Todo>{t.common.toConfirmShort}</Todo>
                </dd>
              </div>
              <div className="py-3.5 text-[0.85rem] text-navy-600">{L(site.hours.whatsapp)}</div>
              <div className="py-3.5 text-[0.85rem] text-navy-600">{L(site.hours.shop)}</div>
            </dl>

            <ButtonAnchor
              href={generalEnquiry(lang)}
              target="_blank"
              rel="noopener noreferrer"
              tone="wa"
              className="mt-7"
            >
              <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
              {t.common.whatsappUs}
            </ButtonAnchor>
          </div>
        </div>
      </Section>
    </>
  );
}
