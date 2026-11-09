"use client";

import PageHeader from "./PageHeader";
import PartIcon from "../PartIcon";
import WorkshopForm from "../WorkshopForm";
import { useLang } from "../LangProvider";
import { Section, SectionHead } from "../ui";
import EngineSwap from "../home/EngineSwap";
import type { IconName } from "@/data/types";

export default function WorkshopPageBody() {
  const { t } = useLang();

  const services: { icon: IconName; title: string; body: string }[] = [
    {
      icon: "engine",
      title: t.workshop.services.mechanicalTitle,
      body: t.workshop.services.mechanicalBody,
    },
    {
      icon: "alternator",
      title: t.workshop.services.electricalTitle,
      body: t.workshop.services.electricalBody,
    },
    {
      icon: "injector",
      title: t.workshop.services.swapTitle,
      body: t.workshop.services.swapBody,
    },
    {
      icon: "suspension",
      title: t.workshop.services.suspensionTitle,
      body: t.workshop.services.suspensionBody,
    },
  ];

  return (
    <>
      <PageHeader title={t.workshop.title} lead={t.workshop.intro} crumb={t.nav.workshop} />

      <Section tone="white">
        <SectionHead title={t.workshop.servicesTitle} />
        <ul className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.title} className="bg-surface p-6">
              <PartIcon name={s.icon} className="h-9 w-9 text-navy-400" />
              <h3 className="fluid-h3 mt-4">
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-navy-500">{s.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* The swap packages live in one component, used here and on the home page. */}
      <EngineSwap />

      <Section id="book" tone="grey">
        <div className="grid gap-9 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
          <SectionHead title={t.workshop.bookTitle} lead={t.workshop.bookBody} />
          <WorkshopForm />
        </div>
      </Section>
    </>
  );
}
