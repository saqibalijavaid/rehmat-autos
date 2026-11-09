"use client";

import PageHeader from "./PageHeader";
import MapPanel from "../MapPanel";
import Todo from "../Todo";
import { useLang } from "../LangProvider";
import { ButtonAnchor, Section, WhatsAppIcon } from "../ui";
import { site } from "@/data/site";
import { generalEnquiry, telLink } from "@/lib/whatsapp";
import { isTbd } from "@/data/types";

export default function ContactPageBody() {
  const { t, L, lang } = useLang();

  return (
    <>
      <PageHeader title={t.contact.title} lead={t.contact.lead} crumb={t.nav.contact} />

      <Section tone="white">
        <div className="grid gap-9 lg:grid-cols-[1fr_1.25fr] lg:gap-12">
          <div className="space-y-px bg-line">
            {/* Call */}
            <div className="bg-surface p-5 sm:p-6">
              <h2 className="eyebrow">{t.contact.callTitle}</h2>
              <ul className="mt-3 space-y-3">
                {site.contacts.map((c) => (
                  <li key={c.id}>
                    <a
                      href={telLink(c.tel)}
                      className="latin text-[1.05rem] font-semibold text-navy-800 hover:text-teal-700"
                    >
                      {c.display}
                    </a>
                    <span className="block text-[0.8rem] text-navy-500">
                      {c.name} · {L(c.role)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex flex-wrap items-center gap-2 text-[0.82rem] text-navy-500">
                {L(site.hours.calls)}
                <Todo>{t.common.toConfirmShort}</Todo>
              </p>
            </div>

            {/* WhatsApp */}
            <div className="bg-surface p-5 sm:p-6">
              <h2 className="eyebrow">{t.contact.whatsappTitle}</h2>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-navy-500">
                {t.contact.whatsappBody}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonAnchor
                  href={generalEnquiry(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="wa"
                >
                  <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
                  {t.common.whatsappUs}
                </ButtonAnchor>
                <ButtonAnchor
                  href={site.whatsappCatalogue}
                  target="_blank"
                  rel="noopener noreferrer"
                  tone="ghost"
                >
                  {t.common.whatsappCatalogue}
                </ButtonAnchor>
              </div>
              <p className="mt-3 text-[0.8rem] text-navy-400">{L(site.hours.whatsapp)}</p>
            </div>

            {/* Email */}
            <div className="bg-surface p-5 sm:p-6">
              <h2 className="eyebrow">{t.contact.emailTitle}</h2>
              <p className="mt-3">
                {isTbd(site.email) ? <Todo>{site.email.question}</Todo> : null}
              </p>
            </div>

            {/* Social */}
            <div className="bg-surface p-5 sm:p-6">
              <h2 className="eyebrow">{t.contact.socialTitle}</h2>
              <ul className="mt-3 space-y-2">
                {site.socials.map((s) => (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[0.9rem] text-navy-700 underline decoration-line-strong underline-offset-4 hover:text-teal-700 hover:decoration-teal-500"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h2 className="eyebrow">{t.contact.visitTitle}</h2>
            <div className="mt-3">
              <MapPanel title={t.contact.mapTitle} />
            </div>
            <p className="mt-4 border-s-2 border-teal-500/50 bg-surface-2 py-3 ps-4 text-[0.85rem] leading-relaxed text-navy-500">
              {L(site.hours.shop)}
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
