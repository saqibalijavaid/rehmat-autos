"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import LangToggle from "./LangToggle";
import { useLang } from "./LangProvider";
import { ButtonAnchor, Container, WhatsAppIcon } from "./ui";
import { primaryContact, site } from "@/data/site";
import { generalEnquiry, telLink } from "@/lib/whatsapp";

export default function Header() {
  const { t, lang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [drawerRoute, setDrawerRoute] = useState(pathname);

  // Close the drawer when the route changes. Adjusted during render rather
  // than in an effect, so the drawer never paints open on the new page.
  if (drawerRoute !== pathname) {
    setDrawerRoute(pathname);
    setOpen(false);
  }

  // Lock the page behind the open drawer.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/parts", label: t.nav.parts },
    { href: "/workshop", label: t.nav.workshop },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-700/97 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-teal-700 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        {t.nav.skipToContent}
      </a>

      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label={site.name}>
          <Logo tone="light" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t.nav.menu}>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`relative px-3 py-2 text-[0.875rem] transition-colors duration-150 ${
                isActive(link.href) ? "text-white" : "text-navy-200 hover:text-white"
              }`}
            >
              {link.label}
              {isActive(link.href) ? (
                <span className="absolute inset-x-3 -bottom-px h-0.5 bg-teal-400" aria-hidden="true" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LangToggle tone="light" />
          </div>

          {/* Wrapped, not `hidden sm:inline-flex` — ButtonAnchor's own
              `inline-flex` would win over `hidden` and leak onto phones. */}
          <div className="hidden sm:block">
            <ButtonAnchor href={telLink(primaryContact.tel)} tone="ghost-light" className="px-3.5">
              <PhoneIcon className="h-4 w-4" />
              <span className="latin">{primaryContact.display}</span>
            </ButtonAnchor>
          </div>

          <ButtonAnchor
            href={generalEnquiry(lang)}
            target="_blank"
            rel="noopener noreferrer"
            tone="wa"
            className="px-3.5"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden md:inline">{t.common.whatsapp}</span>
          </ButtonAnchor>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            className="flex h-11 w-11 items-center justify-center text-white lg:hidden"
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-white/10 bg-navy-800 lg:hidden"
      >
        <Container className="py-3">
          <nav className="flex flex-col" aria-label={t.nav.menu}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`flex min-h-[3rem] items-center border-b border-white/8 text-[0.95rem] ${
                  isActive(link.href) ? "text-teal-300" : "text-navy-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3 pb-1">
            <LangToggle tone="light" />
            <a
              href={telLink(primaryContact.tel)}
              className="latin text-[0.9rem] text-navy-100 underline decoration-teal-400/60 underline-offset-4"
            >
              {primaryContact.display}
            </a>
          </div>
        </Container>
      </div>
    </header>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5.2 2.4 6.6 5 5.3 6.4c.6 1.4 1.9 2.7 3.3 3.3L10 8.4l2.6 1.4v2.4c0 .7-.6 1.3-1.3 1.2C6.6 13 3 9.4 2.6 4.7c-.1-.7.5-1.3 1.2-1.3h1.4z" />
    </svg>
  );
}

function MenuIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 5.5h14M3 10h14M3 14.5h14" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" />
    </svg>
  );
}
