import type { Localized, Make, MakeId } from "./types";

/**
 * Powers the Part Finder dropdowns on the home page.
 *
 * Model lists are the cars actually running in Lahore in the 2005–2025 window
 * the shop stocks for. They are a starting point for the client to prune —
 * nothing here claims a part is in stock, the finder only composes a WhatsApp
 * message. TODO (client): trim or extend these lists.
 */

export const makes: Make[] = [
  {
    id: "honda",
    name: "Honda",
    models: [
      "City",
      "Civic",
      "BR-V",
      "Vezel",
      "Fit / Jazz",
      "Freed",
      "Accord",
      "Insight",
      "N-Wgn (660cc)",
      "N-One (660cc)",
    ],
  },
  {
    id: "toyota",
    name: "Toyota",
    models: [
      "Corolla",
      "Yaris",
      "Vitz",
      "Aqua",
      "Prius",
      "Passo",
      "Belta",
      "Premio",
      "Raize",
      "Rush",
      "Avanza",
      "Hilux",
      "Fortuner",
      "Land Cruiser",
    ],
  },
  {
    id: "suzuki",
    name: "Suzuki",
    models: [
      "Alto",
      "Mehran",
      "Cultus",
      "Wagon R",
      "Swift",
      "Ciaz",
      "Every",
      "Bolan",
      "Ravi",
      "Hustler (660cc)",
      "Spacia (660cc)",
    ],
  },
  {
    id: "daihatsu",
    name: "Daihatsu",
    models: [
      "Mira (660cc)",
      "Mira e:S (660cc)",
      "Move (660cc)",
      "Tanto (660cc)",
      "Cuore (660cc)",
      "Esse (660cc)",
      "Boon",
      "Hijet (660cc)",
    ],
  },
  {
    id: "nissan",
    name: "Nissan",
    models: [
      "Dayz (660cc)",
      "Dayz Roox (660cc)",
      "Moco (660cc)",
      "Otti (660cc)",
      "Clipper (660cc)",
      "Kix (660cc)",
    ],
  },
];

export const makeById = (id: MakeId) => makes.find((m) => m.id === id);

export const makeName = (id: MakeId) => makeById(id)?.name ?? id;

/** 2005–2025, newest first — most enquiries are for recent imports. */
export const years: string[] = Array.from({ length: 2025 - 2005 + 1 }, (_, i) => String(2025 - i));

/** Part types offered in the finder. Kept deliberately plain-spoken. */
export const partTypes: { id: string; label: Localized }[] = [
  { id: "engine-assembly", label: { en: "Complete engine assembly", ur: "مکمل انجن اسمبلی" } },
  { id: "engine-part", label: { en: "Engine part (internal)", ur: "انجن کا پرزہ" } },
  { id: "suspension", label: { en: "Suspension (strut / shock / coil)", ur: "سسپنشن (شاکر / کوائل)" } },
  { id: "knuckle", label: { en: "Knuckle / hub", ur: "نکل / ہب" } },
  { id: "brake-assembly", label: { en: "Brake assembly", ur: "بریک اسمبلی" } },
  { id: "steering-rack", label: { en: "Steering rack", ur: "اسٹیئرنگ ریک" } },
  { id: "alternator", label: { en: "Alternator", ur: "آلٹرنیٹر" } },
  { id: "starter", label: { en: "Starter motor", ur: "سیلف / اسٹارٹر" } },
  { id: "ignition-coil", label: { en: "Ignition coil", ur: "اگنیشن کوائل" } },
  { id: "spark-plugs", label: { en: "Spark plugs", ur: "سپارک پلگ" } },
  { id: "oxygen-sensor", label: { en: "Oxygen sensor", ur: "آکسیجن سینسر" } },
  { id: "oil-control-valve", label: { en: "Oil control valve (VVT)", ur: "آئل کنٹرول والو (VVT)" } },
  { id: "throttle-body", label: { en: "Throttle body", ur: "تھروٹل باڈی" } },
  { id: "injectors", label: { en: "Fuel rail / injectors", ur: "فیول ریل / انجیکٹر" } },
  { id: "catalytic-converter", label: { en: "Catalytic converter", ur: "کیٹلیٹک کنورٹر" } },
  { id: "other", label: { en: "Something else", ur: "کوئی اور پارٹ" } },
];
