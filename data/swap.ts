import type { Localized, SwapPackage } from "./types";

/**
 * Engine swap service. Prices are deliberately absent — the client quotes per
 * car on WhatsApp. Do not add figures here without written confirmation.
 */

export const swapPackages: SwapPackage[] = [
  {
    id: "complete",
    name: { en: "Package 1 — Complete", ur: "پیکیج 1 — مکمل" },
    tagline: {
      en: "Everything the swap needs, done in one visit.",
      ur: "انجن سویپ کا سارا کام، ایک ہی بار میں۔",
    },
    includes: [
      { en: "Engine assembly", ur: "انجن اسمبلی" },
      { en: "Fitting", ur: "فٹنگ" },
      { en: "Engine oil", ur: "انجن آئل" },
      { en: "Oil filter", ur: "آئل فلٹر" },
      { en: "Radiator wash", ur: "ریڈی ایٹر واش" },
      { en: "Pipe wash", ur: "پائپ واش" },
      { en: "Coolant", ur: "کولنٹ" },
    ],
    recommended: true,
  },
  {
    id: "basic",
    name: { en: "Package 2 — Basic", ur: "پیکیج 2 — بنیادی" },
    tagline: {
      en: "Assembly and fitting only. You arrange the rest.",
      ur: "صرف اسمبلی اور فٹنگ۔ باقی سامان آپ کا۔",
    },
    includes: [
      { en: "Engine assembly", ur: "انجن اسمبلی" },
      { en: "Fitting", ur: "فٹنگ" },
    ],
    excludes: [
      { en: "Oil, filter, coolant and washes handled by you", ur: "آئل، فلٹر، کولنٹ اور واش آپ کے ذمے" },
    ],
  },
];

/** Where the work can happen. Both options are the client's own wording. */
export const swapOptions: { id: string; title: Localized; body: Localized }[] = [
  {
    id: "our-workshop",
    title: { en: "At our workshop", ur: "ہماری ورکشاپ میں" },
    body: {
      en: "Bring the car to Bilal Ganj and our own mechanic fits the engine.",
      ur: "گاڑی بلال گنج لے آئیں، ہمارا اپنا مکینک انجن فٹ کرے گا۔",
    },
  },
  {
    id: "your-workshop",
    title: { en: "At your workshop", ur: "آپ کی ورکشاپ میں" },
    body: {
      en: "We send a mechanic to your own workshop anywhere in Lahore. The fare is fixed before he leaves — no surprises on the day.",
      ur: "ہم لاہور میں کہیں بھی آپ کی ورکشاپ پر اپنا مکینک بھیج دیتے ہیں۔ کرایہ پہلے ہی طے ہو جاتا ہے — بعد میں کوئی اضافی بات نہیں۔",
    },
  },
];

/** The process, in the order the customer experiences it. */
export const swapProcess: { step: number; title: Localized; body: Localized }[] = [
  {
    step: 1,
    title: { en: "Book a day ahead", ur: "ایک دن پہلے وقت لیں" },
    body: {
      en: "Book your time one day before you bring the car in, and fix the complete package the same day you book.",
      ur: "گاڑی لانے سے ایک دن پہلے وقت لے لیں، اور مکمل پیکیج بھی اسی دن طے کر لیں۔",
    },
  },
  {
    step: 2,
    title: { en: "The swap itself", ur: "انجن کی تبدیلی" },
    body: {
      en: "Our job is the engine assembly swap. That is what the package covers and what we guarantee.",
      ur: "ہمارا کام انجن اسمبلی کی تبدیلی ہے۔ پیکیج میں یہی شامل ہے اور اسی کی گارنٹی ہے۔",
    },
  },
  {
    step: 3,
    title: { en: "Anything else found", ur: "اگر کوئی اور کام نکلے" },
    body: {
      en: "Other faults sometimes surface during the job, most often electrical. Those are quoted and charged separately — we tell you before we touch them.",
      ur: "کام کے دوران بعض اوقات دوسرے مسائل سامنے آتے ہیں، زیادہ تر الیکٹریکل۔ ان کا خرچ الگ ہوتا ہے — ہاتھ لگانے سے پہلے آپ کو بتا دیا جاتا ہے۔",
    },
  },
  {
    step: 4,
    title: { en: "Under guarantee", ur: "گارنٹی کے ساتھ" },
    body: {
      en: "The work and the parts are both covered — 7-day road test on the engine, 1-day check on electrical parts.",
      ur: "کام اور پارٹس دونوں گارنٹی میں ہیں — انجن پر 7 دن روڈ ٹیسٹ، الیکٹریکل پارٹس پر 1 دن چیک۔",
    },
  },
];
