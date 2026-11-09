import type { Localized } from "./types";

/**
 * The three guarantees from the client's flyer, kept in their own file because
 * they appear on the home page, every product page and the workshop page.
 */

export const warranties: {
  id: string;
  title: Localized;
  body: Localized;
  needsClient?: boolean;
}[] = [
  {
    id: "non-repair",
    title: { en: "Non-Repair Guarantee", ur: "بغیر مرمت کی گارنٹی" },
    body: {
      en: "Parts are sold as they came out of the donor car — unopened and never repaired before sale.",
      ur: "پارٹس اسی حالت میں فروخت ہوتے ہیں جس میں گاڑی سے نکلے — نہ کھولے گئے، نہ فروخت سے پہلے مرمت کیے گئے۔",
    },
    /** TODO (client): confirm the exact wording and scope of this guarantee. */
    needsClient: true,
  },
  {
    id: "road-test",
    title: { en: "7-Day Road Test Warranty", ur: "7 دن روڈ ٹیسٹ وارنٹی" },
    body: {
      en: "Seven days to road test the part on your own car and come back if something is wrong.",
      ur: "سات دن تک اپنی گاڑی پر پارٹ چلا کر دیکھیں، مسئلہ ہو تو واپس آ جائیں۔",
    },
  },
  {
    id: "electrical-check",
    title: { en: "1-Day Check Warranty — Electrical", ur: "1 دن چیک وارنٹی — الیکٹریکل" },
    body: {
      en: "Electrical parts carry a one-day check warranty, so you can have them tested straight away.",
      ur: "الیکٹریکل پارٹس پر ایک دن کی چیک وارنٹی ہے، تاکہ آپ فوراً ٹیسٹ کروا سکیں۔",
    },
  },
];
