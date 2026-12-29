"use client";

import { useEffect } from "react";

/**
 * While the site is a pitch, every call, WhatsApp and social link points at
 * "#" (see data/site.ts). This stops those taps from doing anything at all:
 * no jump to the top of the page and no new blank tab.
 */
export default function PlaceholderLinks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest?.('a[href="#"]');
      if (anchor) event.preventDefault();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
