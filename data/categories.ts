import type { Category, CategoryId } from "./types";

export const categories: Category[] = [
  {
    id: "engines",
    slug: "engines-assemblies",
    name: { en: "Engines & Assemblies", ur: "انجن اور اسمبلیاں" },
    blurb: {
      en: "Complete petrol engine assemblies, 660cc to 1800cc.",
      ur: "مکمل پیٹرول انجن اسمبلیاں، 660cc سے 1800cc تک۔",
    },
    icon: "engine",
  },
  {
    id: "suspension",
    slug: "suspension",
    name: { en: "Suspension", ur: "سسپنشن" },
    blurb: {
      en: "Struts, shocks, coils, knuckles and brake assemblies.",
      ur: "شاکر، کوائل، نکل اور بریک اسمبلیاں۔",
    },
    icon: "suspension",
  },
  {
    id: "ignition",
    slug: "ignition",
    name: { en: "Ignition", ur: "اگنیشن" },
    blurb: {
      en: "Coils and iridium plug sets for 4 and 8 plug engines.",
      ur: "کوائل اور ایریڈیم پلگ سیٹ، 4 اور 8 پلگ انجن کے لیے۔",
    },
    icon: "sparkplug",
  },
  {
    id: "sensors",
    slug: "sensors",
    name: { en: "Sensors", ur: "سینسر" },
    blurb: {
      en: "Oxygen sensors and VVT oil control valves.",
      ur: "آکسیجن سینسر اور VVT آئل کنٹرول والو۔",
    },
    icon: "sensor",
  },
  {
    id: "fuel-air",
    slug: "fuel-and-air",
    name: { en: "Fuel & Air", ur: "فیول اور ایئر" },
    blurb: {
      en: "Throttle bodies, fuel rails and injectors.",
      ur: "تھروٹل باڈی، فیول ریل اور انجیکٹر۔",
    },
    icon: "injector",
  },
  {
    id: "steering",
    slug: "steering",
    name: { en: "Steering", ur: "اسٹیئرنگ" },
    blurb: {
      en: "Steering rack assemblies, manual and power.",
      ur: "اسٹیئرنگ ریک اسمبلی، مینوئل اور پاور۔",
    },
    icon: "steering",
  },
  {
    id: "electrical",
    slug: "electrical",
    name: { en: "Electrical", ur: "الیکٹریکل" },
    blurb: {
      en: "Starters, alternators and engine accessories.",
      ur: "سیلف، آلٹرنیٹر اور انجن کی ایکسیسریز۔",
    },
    icon: "alternator",
  },
  {
    id: "exhaust",
    slug: "exhaust",
    name: { en: "Exhaust", ur: "ایگزاسٹ" },
    blurb: {
      en: "Catalytic converters pulled from Japanese units.",
      ur: "جاپانی گاڑیوں سے نکالے گئے کیٹلیٹک کنورٹر۔",
    },
    icon: "exhaust",
  },
];

export const categoryById = (id: CategoryId) => categories.find((c) => c.id === id);

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
