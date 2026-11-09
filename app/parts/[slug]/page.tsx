import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ProductPageBody from "@/components/pages/ProductPageBody";
import { productBySlug, products } from "@/data/products";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";
import { categoryById } from "@/data/categories";

/** Every part page is prerendered — nothing here needs a server at runtime. */
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) return pageMetadata({ title: "Part not found", description: "", path: "/parts" });

  return pageMetadata({
    title: `${product.name.en} — Genuine Japanese Used, Lahore`,
    description: product.shortDescription.en,
    path: `/parts/${product.slug}`,
    keywords: [
      product.name.en,
      "used Japanese auto parts Lahore",
      "Bilal Ganj auto parts",
      ...product.fits.map((f) => f.en),
    ],
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productBySlug(slug);
  if (!product) notFound();

  const category = categoryById(product.category);

  return (
    <>
      <JsonLd
        data={productJsonLd({
          name: product.name.en,
          description: product.shortDescription.en,
          slug: product.slug,
          image: product.image,
          condition: product.condition.en,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Parts", path: "/parts" },
          ...(category ? [{ name: category.name.en, path: "/parts" }] : []),
          { name: product.name.en, path: `/parts/${product.slug}` },
        ])}
      />
      <ProductPageBody slug={product.slug} />
    </>
  );
}
