import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * Every page is prerendered at build time and nothing needs a server at
   * runtime, so `npm run build` deploys to Vercel as static output.
   *
   * `npm run build:static` sets STATIC_EXPORT=1 and writes a plain folder of
   * HTML to ./out instead — for any static host, or for handing the client a
   * folder they can open. Both targets build from the same source.
   */
  output: process.env.STATIC_EXPORT === "1" ? "export" : undefined,

  images: {
    /**
     * Placeholder art is hand-authored SVG, which the image optimizer will not
     * process. Serving the files directly keeps them crisp, keeps the payload
     * tiny on Pakistani mobile data, and keeps `output: "export"` working.
     *
     * When the client's real JPEG/PNG photos land, drop this flag so Vercel
     * optimizes them, and keep the <Image> components exactly as they are.
     */
    unoptimized: true,
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
