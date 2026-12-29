"use client";

import Link from "next/link";
import Logo from "./Logo";
import Todo from "./Todo";
import { useLang } from "./LangProvider";
import { Container } from "./ui";
import { mapsDirectionsUrl, site } from "@/data/site";
import { telLink } from "@/lib/whatsapp";
import { isTbd } from "@/data/types";

export default function Footer() {
  const { t, L } = useLang();
  const year = 2026;

  return (
    <footer className="mt-auto border-t border-white/10 bg-navy-800 text-navy-200">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" withSecondary />
            <p className="mt-4 max-w-xs text-[0.85rem] leading-relaxed text-navy-300">
              {t.footer.blurb}
            </p>
          </div>

          <div>
            <h2 className="eyebrow-light">{t.common.address}</h2>
            <address className="mt-3 text-[0.85rem] leading-relaxed text-navy-300 not-italic">
              {site.address.shop}
              <br />
              {site.address.building}, {site.address.street}
              <br />
              {site.address.area}, {site.address.city}
              <br />
              <span className="latin">{site.address.plusCode}</span>
            </address>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-[0.85rem] text-teal-300 underline decoration-teal-300/40 underline-offset-4 hover:decoration-teal-300"
            >
              {t.common.getDirections}
            </a>
          </div>

          <div>
            <h2 className="eyebrow-light">{t.common.phone}</h2>
            <ul className="mt-3 space-y-2.5 text-[0.85rem]">
              {site.contacts.map((c) => (
                <li key={c.id}>
                  <a href={telLink(c.tel)} className="text-navy-100 hover:text-white">
                    <span className="latin">{c.display}</span>
                  </a>
                  <span className="block text-[0.78rem] text-navy-300">
                    {c.name} · {L(c.role)}
                  </span>
                </li>
              ))}
            </ul>

            <h2 className="eyebrow-light mt-6">{t.common.hours}</h2>
            <ul className="mt-3 space-y-1.5 text-[0.85rem] text-navy-300">
              <li>
                {L(site.hours.calls)}{" "}
                {site.hours.callsNeedsConfirming ? (
                  <Todo className="ml-1 align-middle">{t.common.toConfirmShort}</Todo>
                ) : null}
              </li>
              <li>{L(site.hours.whatsapp)}</li>
              <li>{L(site.hours.shop)}</li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow-light">{t.common.quickLinks}</h2>
            <ul className="mt-3 space-y-2 text-[0.85rem]">
              {[
                { href: "/parts", label: t.nav.parts },
                { href: "/workshop", label: t.nav.workshop },
                { href: "/about", label: t.nav.about },
                { href: "/contact", label: t.nav.contact },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-navy-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="eyebrow-light mt-6">{t.common.followUs}</h2>
            <ul className="mt-3 space-y-2 text-[0.85rem]">
              {site.socials.map((s) => (
                <li key={s.id}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy-200 hover:text-white"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>

            <h2 className="eyebrow-light mt-6">{t.common.email}</h2>
            <div className="mt-3 text-[0.85rem]">
              {isTbd(site.email) ? <Todo>{t.common.toConfirm}</Todo> : null}
            </div>
          </div>
        </div>

        <div className="mt-11 border-t border-white/10 pt-6 pb-20">
          <p className="text-[0.75rem] leading-relaxed text-navy-300">{t.footer.disclaimer}</p>
          <div className="mt-4 flex flex-col gap-2 text-[0.75rem] text-navy-300 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © <span className="latin">{year}</span> {site.name}. {t.footer.rights}
            </p>
            <p>
              {t.footer.builtBy}{" "}
              <a
                href="https://maltoki.dev"
                target="_blank"
                rel="noopener"
                className="font-semibold text-white underline decoration-teal-300/60 underline-offset-4 hover:decoration-teal-300"
              >
                <span className="latin">Maltoki Dev</span>
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
