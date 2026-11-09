import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { site } from "@/data/site";

/** Needed so `output: "export"` can write this file at build time. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/parts`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/workshop`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "yearly", priority: 0.5 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.7 },
  ];

  const partPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${site.url}/parts/${p.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...partPages];
}
