"use client";

import Link from "next/link";
import { useLang } from "../LangProvider";
import { Container } from "../ui";

/** Navy page masthead with a breadcrumb. Same grid texture as the hero. */
export default function PageHeader({
  title,
  lead,
  crumb,
}: {
  title: string;
  lead?: string;
  crumb: string;
}) {
  const { t } = useLang();

  return (
    <div className="relative overflow-hidden border-b border-white/10 bg-navy-700">
      <div className="rule-grid absolute inset-0" aria-hidden="true" />
      <Container className="relative py-10 sm:py-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.78rem] text-navy-300">
            <li>
              <Link href="/" className="hover:text-white">
                {t.nav.home}
              </Link>
            </li>
            <li aria-hidden="true" className="text-navy-300">
              /
            </li>
            <li className="text-teal-300">{crumb}</li>
          </ol>
        </nav>

        <h1 className="fluid-h1 mt-4 text-white">
          {title}
        </h1>
        <span className="mt-5 block h-px w-12 bg-teal-400/60" aria-hidden="true" />
        {lead ? (
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-navy-200">{lead}</p>
        ) : null}
      </Container>
    </div>
  );
}
