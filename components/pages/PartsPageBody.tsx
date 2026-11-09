"use client";

import { Suspense } from "react";
import PartsCatalogue from "../PartsCatalogue";
import PageHeader from "./PageHeader";
import { useLang } from "../LangProvider";
import { Section } from "../ui";

export default function PartsPageBody() {
  const { t } = useLang();
  return (
    <>
      <PageHeader title={t.parts.title} lead={t.parts.intro} crumb={t.nav.parts} />
      <Section tone="white">
        {/* useSearchParams reads ?category= — needs a boundary on a static page. */}
        <Suspense fallback={<div className="min-h-[28rem]" aria-hidden="true" />}>
          <PartsCatalogue />
        </Suspense>
      </Section>
    </>
  );
}
