"use client";

import Link from "next/link";
import PartIcon from "../PartIcon";
import Reveal from "../Reveal";
import { useLang } from "../LangProvider";
import { ArrowIcon, Section, SectionHead } from "../ui";
import { categories } from "@/data/categories";
import { countByCategory } from "@/data/products";

export default function Categories() {
  const { t, L } = useLang();

  return (
    <Section tone="white">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow={t.home.categories.eyebrow} title={t.home.categories.title} />
        <Link
          href="/parts"
          className="inline-flex items-center gap-1.5 text-[0.85rem] text-teal-700 underline decoration-teal-500/35 underline-offset-4 hover:decoration-teal-700"
        >
          {t.home.categories.viewAll}
          <ArrowIcon className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
      </div>

      <ul className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => {
          const count = countByCategory(c.id);
          return (
            <Reveal as="li" key={c.id} delay={i * 35} className="bg-surface">
              <Link
                href={`/parts?category=${c.slug}`}
                className="group flex h-full flex-col p-5 transition-colors duration-150 ease-out-soft hover:bg-surface-2"
              >
                <PartIcon
                  name={c.icon}
                  className="h-9 w-9 text-navy-400 transition-colors duration-150 group-hover:text-teal-500"
                />
                <h3 className="mt-4 text-[0.95rem] leading-snug font-semibold">
                  {L(c.name)}
                </h3>
                <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-navy-500">
                  {L(c.blurb)}
                </p>
                <p className="mt-4 text-[0.72rem] tracking-wide text-navy-400">
                  {count === 1 ? t.home.categories.itemsOne : `${count} ${t.home.categories.itemsMany}`}
                </p>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
