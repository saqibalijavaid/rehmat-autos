"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "./LangProvider";
import { ArrowIcon, WhatsAppIcon } from "./ui";
import { categoryById } from "@/data/categories";
import { productEnquiry } from "@/lib/whatsapp";
import type { Product } from "@/data/types";

export default function ProductCard({ product }: { product: Product }) {
  const { t, L, lang } = useLang();
  const category = categoryById(product.category);

  return (
    <article className="group flex flex-col border border-line bg-surface transition-colors duration-150 ease-out-soft hover:border-navy-300">
      <Link
        href={`/parts/${product.slug}`}
        className="relative block aspect-4/3 overflow-hidden border-b border-line bg-surface-2"
      >
        <Image
          src={product.image}
          alt={L(product.imageAlt)}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {category ? (
          <p className="eyebrow text-[0.62rem]">{L(category.name)}</p>
        ) : null}

        <h3 className="mt-2 text-[1rem] leading-snug font-semibold">
          <Link href={`/parts/${product.slug}`} className="hover:text-teal-700">
            {L(product.name)}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-3 text-[0.85rem] leading-relaxed text-navy-500">
          {L(product.shortDescription)}
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-line pt-3.5 text-[0.75rem] text-navy-400">
          <span className="inline-block h-1.5 w-1.5 shrink-0 bg-teal-500" aria-hidden="true" />
          {L(product.condition)}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          {/* No invented prices, anywhere. */}
          <span className="text-[0.85rem] font-semibold text-navy-600">
            {t.common.priceOnRequest}
          </span>

          <div className="flex items-center gap-1.5">
            <a
              href={productEnquiry(L(product.name), lang)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.product.enquireShort} — ${L(product.name)}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-wa bg-wa text-navy-900 transition-colors duration-150 hover:border-wa-dark hover:bg-wa-dark"
            >
              <WhatsAppIcon className="h-[1.05rem] w-[1.05rem]" />
            </a>
            <Link
              href={`/parts/${product.slug}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xs border border-line-strong px-3 text-[0.8rem] text-navy-700 transition-colors duration-150 hover:border-navy-400 hover:bg-surface-2"
            >
              {t.common.viewDetails}
              <ArrowIcon className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
