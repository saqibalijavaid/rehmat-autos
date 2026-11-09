"use client";

import { useLang } from "./LangProvider";
import { ButtonAnchor } from "./ui";
import { mapsDirectionsUrl, mapsEmbedUrl, site } from "@/data/site";

/**
 * Keyless Google Maps embed, lazy-loaded so it never blocks first paint on a
 * slow connection.
 */
export default function MapPanel({ title }: { title: string }) {
  const { t } = useLang();

  return (
    <div className="border border-line bg-surface">
      <div className="relative aspect-4/3 w-full overflow-hidden border-b border-line bg-surface-2 sm:aspect-16/9">
        <iframe
          src={mapsEmbedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full"
          style={{ border: 0 }}
        />
      </div>
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <address className="text-[0.9rem] leading-relaxed text-navy-600 not-italic">
            {site.address.shop}, {site.address.building}
            <br />
            {site.address.street}, {site.address.area}, {site.address.city}
          </address>
          <p className="mt-2 text-[0.78rem] text-navy-400">
            {t.home.location.plusCode}: <span className="latin">{site.address.plusCode}</span>
          </p>
        </div>
        <ButtonAnchor
          href={mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tone="navy"
          className="shrink-0"
        >
          {t.common.getDirections}
        </ButtonAnchor>
      </div>
    </div>
  );
}
