import { ImageResponse } from "next/og";

/**
 * Social card, generated at build time. Navy, hairline grid, teal diamond —
 * the same language as the hero, so a shared link looks like the site.
 */
/** Needed so `output: "export"` can write the PNG at build time. */
export const dynamic = "force-static";

export const alt = "Rehmat Autos — Genuine Japanese Engine & Suspension Parts, Bilal Ganj, Lahore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#1b2a4a",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          padding: "80px 88px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 44,
              height: 44,
              background: "#1a9bb5",
              transform: "rotate(45deg)",
              display: "flex",
            }}
          />
          <div
            style={{ color: "#ffffff", fontSize: 32, fontWeight: 700, letterSpacing: 7, display: "flex" }}
          >
            REHMAT AUTOS
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{ color: "#ffffff", fontSize: 62, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1, display: "flex", flexWrap: "wrap", maxWidth: 920 }}
          >
            Genuine Japanese Engine &amp; Suspension Parts
          </div>
          <div style={{ color: "#9adce8", fontSize: 27, marginTop: 30, display: "flex" }}>
            Honda · Toyota · Suzuki · Daihatsu · Nissan
          </div>
          <div style={{ color: "#94a5c0", fontSize: 23, marginTop: 14, display: "flex" }}>
            660cc–1800cc · 2005–2025 · Bilal Ganj, Lahore
          </div>
        </div>

        <div style={{ display: "flex", width: 76, height: 4, background: "#1a9bb5" }} />
      </div>
    ),
    size,
  );
}
