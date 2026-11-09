"use client";

import Link from "next/link";
import ProductCard from "../ProductCard";
import Reveal from "../Reveal";
import { useLang } from "../LangProvider";
import { ArrowIcon, Section, SectionHead } from "../ui";
import { featuredProducts } from "@/data/products";

export default function Featured() {
  const { t } = useLang();

  return (
    <Section tone="white">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow={t.home.featured.eyebrow} title={t.home.featured.title} />
        <Link
          href="/parts"
          className="inline-flex items-center gap-1.5 text-[0.85rem] text-teal-700 underline decoration-teal-500/35 underline-offset-4 hover:decoration-teal-700"
        >
          {t.home.featured.viewAll}
          <ArrowIcon className="h-3.5 w-3.5 rtl:rotate-180" />
        </Link>
      </div>

      <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProducts.map((p, i) => (
          <Reveal key={p.id} delay={i * 40}>
            <ProductCard product={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
