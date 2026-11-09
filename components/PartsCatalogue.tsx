"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import { useLang } from "./LangProvider";
import { ButtonAnchor, WhatsAppIcon } from "./ui";
import { FieldLabel, Input, Select } from "./Field";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { makes } from "@/data/vehicles";
import { generalEnquiry } from "@/lib/whatsapp";
import type { CategoryId, MakeId } from "@/data/types";

/** Search + make + category, all client-side over the static catalogue. */
export default function PartsCatalogue() {
  const { t, L, lang } = useLang();
  const [query, setQuery] = useState("");
  const [make, setMake] = useState<MakeId | "">("");

  /**
   * Category can arrive as ?category=<slug> from the home page grid. The URL
   * seeds the filter; once the visitor touches the dropdown their choice takes
   * over. No effect, no state sync — the override is just a second value.
   */
  const searchParams = useSearchParams();
  const fromUrl =
    categories.find((c) => c.slug === searchParams.get("category"))?.id ?? "";
  const [categoryOverride, setCategoryOverride] = useState<CategoryId | "" | null>(null);
  const category: CategoryId | "" = categoryOverride ?? fromUrl;
  const setCategory = (next: CategoryId | "") => setCategoryOverride(next);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (make && !p.makes.includes(make)) return false;
      if (category && p.category !== category) return false;
      if (!q) return true;
      const haystack = [
        p.name.en,
        p.name.ur,
        p.shortDescription.en,
        p.shortDescription.ur,
        ...p.fits.flatMap((f) => [f.en, f.ur]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, make, category]);

  const filtered = Boolean(query || make || category);

  return (
    <div>
      <div className="grid gap-4 border border-line bg-surface-2 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-[2fr_1fr_1fr]">
        <div>
          <FieldLabel htmlFor="parts-search">{t.parts.searchLabel}</FieldLabel>
          <Input
            id="parts-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.parts.searchPlaceholder}
            autoComplete="off"
          />
        </div>

        <div>
          <FieldLabel htmlFor="parts-make">{t.parts.makeLabel}</FieldLabel>
          <Select
            id="parts-make"
            value={make}
            onChange={(e) => setMake(e.target.value as MakeId | "")}
          >
            <option value="">{t.parts.allMakes}</option>
            {makes.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <FieldLabel htmlFor="parts-category">{t.parts.categoryLabel}</FieldLabel>
          <Select
            id="parts-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId | "")}
          >
            <option value="">{t.parts.allCategories}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {L(c.name)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-[0.85rem] text-navy-500">
          <span className="font-semibold text-navy-700">
            {results.length === 1 ? t.parts.resultsOne : `${results.length} ${t.parts.resultsMany}`}
          </span>
        </p>
        {filtered ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setMake("");
              setCategoryOverride("");
            }}
            className="text-[0.8rem] text-teal-700 underline decoration-teal-500/40 underline-offset-4 hover:decoration-teal-700"
          >
            {t.parts.clear}
          </button>
        ) : null}
      </div>

      {results.length > 0 ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-5 border border-dashed border-line-strong bg-surface-2 p-8 text-center sm:p-12">
          <h2 className="fluid-h3">
            {t.parts.noResultsTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[0.9rem] leading-relaxed text-navy-500">
            {t.parts.noResultsBody}
          </p>
          <ButtonAnchor
            href={generalEnquiry(lang)}
            target="_blank"
            rel="noopener noreferrer"
            tone="wa"
            className="mt-6"
          >
            <WhatsAppIcon className="h-[1.1rem] w-[1.1rem]" />
            {t.parts.noResultsCta}
          </ButtonAnchor>
        </div>
      )}

      <p className="mt-8 border-s-2 border-teal-500/50 bg-surface-2 py-3 ps-4 text-[0.82rem] leading-relaxed text-navy-500">
        {t.parts.demoNote}
      </p>
    </div>
  );
}
