import { site } from "@/data/site";

const SUFFIX = "(via website)";

/**
 * Builds a wa.me link with a URL-encoded, pre-filled message.
 * Every message is tagged "(via website)" so the client can tell at a glance
 * which enquiries the site produced — the one metric that sells a rebuild.
 */
export function buildWhatsAppLink(message: string, number: string = site.whatsappNumber): string {
  if (!number) return "#";
  const body = message.trim();
  const text = body.endsWith(SUFFIX) ? body : `${body} ${SUFFIX}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/** Plain opener used by the header, footer and floating button. */
export function generalEnquiry(lang: "en" | "ur" = "en"): string {
  return buildWhatsAppLink(
    lang === "ur"
      ? "السلام علیکم، مجھے ایک پارٹ کے بارے میں معلومات چاہیے۔"
      : "Assalam o Alaikum, I have a question about a part.",
  );
}

/** Used on product cards and product pages. */
export function productEnquiry(productName: string, lang: "en" | "ur" = "en"): string {
  return buildWhatsAppLink(
    lang === "ur"
      ? `السلام علیکم، مجھے "${productName}" چاہیے۔ کیا دستیاب ہے اور قیمت کیا ہے؟`
      : `Assalam o Alaikum, I am interested in "${productName}". Is it available and what is the price?`,
  );
}

/** Part finder on the home page. */
export function partFinderEnquiry(
  input: { part: string; make: string; model: string; year: string },
  lang: "en" | "ur" = "en",
): string {
  const { part, make, model, year } = input;
  return buildWhatsAppLink(
    lang === "ur"
      ? `السلام علیکم، مجھے ${make} ${model} ${year} کے لیے ${part} چاہیے۔ کیا دستیاب ہے؟`
      : `Assalam o Alaikum, I need a ${part} for ${make} ${model} ${year}. Is it available?`,
  );
}

/** Workshop booking form. Composed client-side, no backend. */
export function workshopBookingEnquiry(
  input: { name: string; phone: string; car: string; service: string; problem: string; date: string },
  lang: "en" | "ur" = "en",
): string {
  const lines =
    lang === "ur"
      ? [
          "السلام علیکم، مجھے ورکشاپ کا وقت چاہیے۔",
          `نام: ${input.name}`,
          `فون: ${input.phone}`,
          `گاڑی: ${input.car}`,
          `کام: ${input.service}`,
          `مسئلہ: ${input.problem}`,
          `پسندیدہ دن: ${input.date}`,
        ]
      : [
          "Assalam o Alaikum, I would like to book the workshop.",
          `Name: ${input.name}`,
          `Phone: ${input.phone}`,
          `Car: ${input.car}`,
          `Service: ${input.service}`,
          `Problem: ${input.problem}`,
          `Preferred date: ${input.date}`,
        ];
  return buildWhatsAppLink(lines.filter(Boolean).join("\n"));
}

/** Engine swap package cards. */
export function swapEnquiry(packageName: string, lang: "en" | "ur" = "en"): string {
  return buildWhatsAppLink(
    lang === "ur"
      ? `السلام علیکم، مجھے انجن سویپ کے بارے میں معلومات چاہیے (${packageName})۔ قیمت اور وقت بتا دیں۔`
      : `Assalam o Alaikum, I would like a quote for an engine swap (${packageName}). Please share price and timing.`,
  );
}

export function telLink(tel: string): string {
  return tel ? `tel:${tel}` : "#";
}
