"use client";

import Image from "next/image";
import Link from "next/link";
import PartIcon from "../PartIcon";
import ProductCard from "../ProductCard";
import Todo from "../Todo";
import { useLang } from "../LangProvider";
import { ArrowIcon, ButtonAnchor, Container, Section, SectionHead, WhatsAppIcon } from "../ui";
import { categoryById } from "@/data/categories";
import { productBySlug, productsByCategory } from "@/data/products";
import { site } from "@/data/site";
import { warranties } from "@/data/warranty";
import { makeName } from "@/data/vehicles";
import { productEnquiry } from "@/lib/whatsapp";

export default function ProductPageBody({ slug }: { slug: string }) {
  const { t, L, lang } = useLang();
  const product = productBySlug(slug);

  if (!product) {
    return (
      <Section tone="white">
        <p className="text-navy-500">{t.product.notFound}</p>
      </Section>
    );
  }

  const category = categoryById(product.category);
  const related = productsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <>
      {/* Breadcrumb bar — light here, so the part photo leads the page. */}
      <div className="border-b border-line bg-surface-2">
        <Container className="py-3.5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[0.78rem] text-navy-400">
              <li>
                <Link href="/" className="hover:text-navy-700">
                  {t.nav.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/parts" className="hover:text-navy-700">
                  {t.nav.parts}
                </Link>
              </li>
              {category ? (
                <>
                  <li aria-hidden="true">/</li>
                  <li>{L(category.name)}</li>
                </>
              ) : null}
            </ol>
          </nav>
        </Container>
      </div>

      <Section tone="white">
        <div className="grid gap-9 lg:grid-cols-2 lg:gap-12">
          {/* Gallery. One slot now; the client's photos drop into the same ratio. */}
          <div>
            <div className="relative aspect-4/3 overflow-hidden border border-line bg-surface-2">
              <Image
                src={product.image}
                alt={L(product.imageAlt)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="hatch flex aspect-4/3 items-center justify-center border border-dashed border-line-strong"
                  aria-hidden="true"
                >
                  <PartIcon
                    name={category?.icon ?? "engine"}
                    className="h-6 w-6 text-navy-200"
                  />
                </div>
              ))}
            </div>
            <p className="mt-3">
              <Todo>{t.product.galleryNote}</Todo>
            </p>
          </div>

          {/* Detail */}
          <div>
            {category ? <p className="eyebrow">{L(category.name)}</p> : null}
            <h1 className="fluid-h2 mt-2.5">
              {L(product.name)}
            </h1>

            <dl className="mt-6 divide-y divide-line border-y border-line">
              <div className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-[0.78rem] text-navy-400">{t.common.condition}</dt>
                <dd className="text-end text-[0.88rem] font-medium text-navy-700">
                  {L(product.condition)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-[0.78rem] text-navy-400">{t.product.makesLabel}</dt>
                <dd className="latin text-end text-[0.88rem] text-navy-700">
                  {product.makes.map((m) => makeName(m)).join(" · ")}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-[0.78rem] text-navy-400">{t.product.priceLabel}</dt>
                {/* Never a figure. */}
                <dd className="text-end text-[0.88rem] font-semibold text-navy-700">
                  {t.common.priceOnRequest}
                </dd>
              </div>
            </dl>

            <p className="mt-6 text-[0.95rem] leading-relaxed text-navy-600">
              {L(product.shortDescription)}
            </p>

            {product.detail?.map((para, i) => (
              <p key={i} className="mt-4 text-[0.92rem] leading-relaxed text-navy-500">
                {L(para)}
              </p>
            ))}

            <div className="mt-8">
              <ButtonAnchor
                href={productEnquiry(L(product.name), lang)}
                target="_blank"
                rel="noopener noreferrer"
                tone="wa"
                className="w-full px-6 sm:w-auto"
              >
                <WhatsAppIcon className="h-[1.15rem] w-[1.15rem]" />
                {t.product.enquire}
              </ButtonAnchor>
            </div>

            {/* Compatibility */}
            <h2 className="eyebrow mt-10">{t.product.compatibility}</h2>
            <ul className="mt-3 space-y-2">
              {product.fits.map((f) => (
                <li key={f.en} className="flex items-start gap-2.5 text-[0.88rem] text-navy-600">
                  <span className="mt-[0.5em] inline-block h-1.5 w-1.5 shrink-0 bg-teal-500" aria-hidden="true" />
                  {L(f)}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-s-2 border-teal-500/50 bg-surface-2 py-2.5 ps-4 text-[0.82rem] leading-relaxed text-navy-500">
              {t.product.compatibilityNote}
            </p>

            {/* Warranty */}
            <h2 className="eyebrow mt-10">{t.product.warrantyTitle}</h2>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {warranties.map((w) => (
                <li key={w.id} className="py-3.5">
                  <p className="text-[0.88rem] font-semibold text-navy-700">
                    {L(w.title)}
                  </p>
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-navy-500">{L(w.body)}</p>
                </li>
              ))}
            </ul>

            {/* Delivery */}
            <h2 className="eyebrow mt-10">{t.product.deliveryTitle}</h2>
            <p className="mt-3 text-[0.88rem] leading-relaxed text-navy-500">
              {L(site.delivery.lahore)} {L(site.delivery.other)}
            </p>
          </div>
        </div>
      </Section>

      {related.length > 0 ? (
        <Section tone="grey">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead title={t.product.relatedTitle} />
            <Link
              href="/parts"
              className="inline-flex items-center gap-1.5 text-[0.85rem] text-teal-700 underline decoration-teal-500/35 underline-offset-4 hover:decoration-teal-700"
            >
              {t.product.back}
              <ArrowIcon className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Section>
      ) : null}
    </>
  );
}
