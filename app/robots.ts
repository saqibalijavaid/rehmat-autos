import type { MetadataRoute } from "next";

/** Needed so `output: "export"` can write this file at build time. */
export const dynamic = "force-static";

/*
 * Deliberately closed to crawlers while this is an unreviewed demo.
 *
 * The client supplied the brief but has not yet signed off on the page, and
 * every fact they have not confirmed is still marked with an amber TODO badge
 * in the UI. Letting Google index that would make an unapproved page carrying
 * unverified claims into the business's search presence before anyone there
 * had seen it, which is a worse outcome than not being found at all.
 *
 * To go live, three things change together: `disallow` below becomes
 * `allow: "/"` with the sitemap and host lines restored, the `robots` block in
 * app/layout.tsx flips back to index and follow, and the X-Robots-Tag header
 * in vercel.json comes out. Missing one leaves the site half closed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
  };
}
