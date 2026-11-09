import type { CategoryId, MakeId, Product } from "./types";

/**
 * Demo catalogue — 12 seed items drawn from the client's own WhatsApp
 * catalogue and flyer.
 *
 * Rules this file follows, and must keep following:
 *   • No prices. Every item is "Price on request" — nothing is invented.
 *   • No manufacturer emblems. Makes appear as text only.
 *   • Images are neutral line-art placeholders until the client sends photos.
 *     See /public/images/README.md for the shot list.
 */

const CONDITION = {
  en: "Genuine Japanese – Used",
  ur: "اصل جاپانی – استعمال شدہ",
} as const;

export const products: Product[] = [
  {
    id: "p-engine-assembly",
    slug: "petrol-engine-assembly",
    name: { en: "Complete Petrol Engine Assembly", ur: "مکمل پیٹرول انجن اسمبلی" },
    category: "engines",
    makes: ["honda", "toyota", "daihatsu", "nissan"],
    fits: [
      { en: "Honda — City, Civic, Fit, Vezel", ur: "ہونڈا — سٹی، سِوک، فٹ، ویزل" },
      { en: "Toyota — Corolla, Vitz, Passo, Aqua", ur: "ٹویوٹا — کرولا، وٹز، پاسو، ایکوا" },
      { en: "Daihatsu 660cc — Mira, Move, Cuore", ur: "ڈائی ہاٹسو 660cc — میرا، موو، کورے" },
      { en: "Nissan 660cc — Dayz, Moco, Otti", ur: "نسان 660cc — ڈیز، موکو، اوتی" },
    ],
    shortDescription: {
      en: "Imported Japanese engine assemblies from 660cc to 1800cc, 2005–2025 models. Fitting available at our own workshop.",
      ur: "جاپان سے درآمد شدہ انجن اسمبلیاں، 660cc سے 1800cc، 2005 تا 2025 ماڈل۔ ہماری ورکشاپ میں فٹنگ دستیاب ہے۔",
    },
    detail: [
      {
        en: "Assemblies come in as pulled units — never opened and never repaired before sale. Send us your car's make, model and year on WhatsApp and we will send photos and a video of the actual unit before you commit to anything.",
        ur: "انجن اسمبلیاں جاپان سے آنے کی حالت میں ہی فروخت ہوتی ہیں — نہ کھولی جاتی ہیں نہ مرمت کی جاتی ہیں۔ واٹس ایپ پر اپنی گاڑی کی کمپنی، ماڈل اور سال بھیجیں، ہم آپ کو اصل انجن کی تصویریں اور ویڈیو بھیج دیں گے۔",
      },
      {
        en: "Fitting is a separate service with two package options — see the engine swap section on the home page.",
        ur: "فٹنگ الگ سروس ہے جس کے دو پیکیج ہیں — ہوم پیج پر انجن سویپ کا سیکشن دیکھیں۔",
      },
    ],
    condition: CONDITION,
    image: "/images/parts/engine-assembly.svg",
    imageAlt: {
      en: "Placeholder illustration of a complete petrol engine assembly",
      ur: "مکمل پیٹرول انجن اسمبلی کی عارضی تصویر",
    },
    featured: true,
  },
  {
    id: "p-daihatsu-suspension",
    slug: "daihatsu-660-suspension-assembly",
    name: {
      en: "Daihatsu 660cc Suspension Assemblies — Mira / Move",
      ur: "ڈائی ہاٹسو 660cc سسپنشن اسمبلی — میرا / موو",
    },
    category: "suspension",
    makes: ["daihatsu"],
    fits: [
      { en: "Daihatsu Mira (all 660cc generations)", ur: "ڈائی ہاٹسو میرا (تمام 660cc ماڈل)" },
      { en: "Daihatsu Move", ur: "ڈائی ہاٹسو موو" },
      { en: "Daihatsu Mira e:S", ur: "ڈائی ہاٹسو میرا e:S" },
    ],
    shortDescription: {
      en: "Front and rear suspension assemblies for 660cc Daihatsu, pulled from Japanese units and sold unopened.",
      ur: "660cc ڈائی ہاٹسو کے لیے آگے اور پیچھے کی سسپنشن اسمبلیاں، جاپانی گاڑیوں سے نکالی گئیں۔",
    },
    condition: CONDITION,
    image: "/images/parts/suspension-assembly.svg",
    imageAlt: {
      en: "Placeholder illustration of a suspension strut assembly",
      ur: "سسپنشن اسمبلی کی عارضی تصویر",
    },
    featured: true,
  },
  {
    id: "p-suspension-parts",
    slug: "japanese-used-suspension-parts",
    name: {
      en: "Japanese Used Suspension Parts",
      ur: "جاپانی استعمال شدہ سسپنشن پارٹس",
    },
    category: "suspension",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Struts and shock absorbers", ur: "شاکر اور اسٹرٹ" },
      { en: "Coil springs", ur: "کوائل سپرنگ" },
      { en: "Knuckles and hubs", ur: "نکل اور ہب" },
      { en: "Brake assemblies", ur: "بریک اسمبلیاں" },
    ],
    shortDescription: {
      en: "Struts, shocks, coils, knuckles and brake assemblies across Honda, Toyota, Suzuki, Daihatsu and Nissan.",
      ur: "ہونڈا، ٹویوٹا، سوزوکی، ڈائی ہاٹسو اور نسان کے لیے شاکر، کوائل، نکل اور بریک اسمبلیاں۔",
    },
    condition: CONDITION,
    image: "/images/parts/suspension-parts.svg",
    imageAlt: {
      en: "Placeholder illustration of assorted suspension components",
      ur: "مختلف سسپنشن پرزوں کی عارضی تصویر",
    },
  },
  {
    id: "p-iridium-plugs",
    slug: "iridium-spark-plugs-honda-city-idsi",
    name: {
      en: "Iridium Spark Plugs — Set of 4 / 8",
      ur: "ایریڈیم سپارک پلگ — 4 / 8 کا سیٹ",
    },
    category: "ignition",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Honda City i-DSI (8 plug set)", ur: "ہونڈا سٹی i-DSI (8 پلگ کا سیٹ)" },
      { en: "Most 4-cylinder petrol engines (4 plug set)", ur: "زیادہ تر 4 سلنڈر پیٹرول انجن (4 پلگ کا سیٹ)" },
    ],
    shortDescription: {
      en: "Iridium plug sets, including the 8-plug set the Honda City i-DSI needs.",
      ur: "ایریڈیم پلگ سیٹ، بشمول ہونڈا سٹی i-DSI کے لیے 8 پلگ کا سیٹ۔",
    },
    detail: [
      {
        en: "The i-DSI engine runs two plugs per cylinder, so it takes a set of eight — a common source of confusion when ordering. Tell us the engine on WhatsApp and we will confirm the right set before anything ships.",
        ur: "i-DSI انجن میں ہر سلنڈر کے دو پلگ ہوتے ہیں، یعنی آٹھ کا سیٹ درکار ہوتا ہے۔ واٹس ایپ پر انجن بتا دیں، ہم بھیجنے سے پہلے درست سیٹ کی تصدیق کر دیں گے۔",
      },
    ],
    condition: CONDITION,
    image: "/images/parts/spark-plugs.svg",
    imageAlt: {
      en: "Placeholder illustration of a set of spark plugs",
      ur: "سپارک پلگ کے سیٹ کی عارضی تصویر",
    },
    featured: true,
  },
  {
    id: "p-ignition-coils",
    slug: "ignition-coils",
    name: { en: "Ignition Coils", ur: "اگنیشن کوائل" },
    category: "ignition",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Honda, Toyota, Suzuki petrol engines", ur: "ہونڈا، ٹویوٹا، سوزوکی پیٹرول انجن" },
      { en: "Daihatsu and Nissan 660cc", ur: "ڈائی ہاٹسو اور نسان 660cc" },
    ],
    shortDescription: {
      en: "Coil-on-plug and coil pack units pulled from Japanese engines.",
      ur: "جاپانی انجنوں سے نکالی گئی اگنیشن کوائل اور کوائل پیک۔",
    },
    condition: CONDITION,
    image: "/images/parts/ignition-coil.svg",
    imageAlt: {
      en: "Placeholder illustration of an ignition coil",
      ur: "اگنیشن کوائل کی عارضی تصویر",
    },
  },
  {
    id: "p-oil-control-valve",
    slug: "toyota-corolla-13-vvti-oil-control-valve",
    name: {
      en: "Toyota Corolla 1.3 VVT-i Oil Control Valve",
      ur: "ٹویوٹا کرولا 1.3 VVT-i آئل کنٹرول والو",
    },
    category: "sensors",
    makes: ["toyota"],
    fits: [
      { en: "Toyota Corolla 1.3 VVT-i", ur: "ٹویوٹا کرولا 1.3 VVT-i" },
      { en: "Other Toyota 1.3 VVT-i engines — confirm part number", ur: "دیگر ٹویوٹا 1.3 VVT-i انجن — پارٹ نمبر کی تصدیق کروا لیں" },
    ],
    shortDescription: {
      en: "The VVT-i oil control valve (camshaft timing solenoid) for the 1.3 Corolla. Often mislabelled a 'VTEC sensor' — VTEC is a Honda system; this is the correct Toyota part.",
      ur: "1.3 کرولا کے لیے VVT-i آئل کنٹرول والو (کیم شافٹ ٹائمنگ سولینائیڈ)۔ اسے غلطی سے 'VTEC سینسر' کہا جاتا ہے — VTEC ہونڈا کا سسٹم ہے، یہ ٹویوٹا کا درست پارٹ ہے۔",
    },
    detail: [
      {
        en: "Send us a photo of the valve on your engine or your chassis number on WhatsApp and we will match the exact part number before dispatch.",
        ur: "واٹس ایپ پر اپنے انجن پر لگے والو کی تصویر یا چیسس نمبر بھیجیں، ہم بھیجنے سے پہلے درست پارٹ نمبر ملا لیں گے۔",
      },
    ],
    condition: CONDITION,
    image: "/images/parts/oil-control-valve.svg",
    imageAlt: {
      en: "Placeholder illustration of a VVT-i oil control valve",
      ur: "VVT-i آئل کنٹرول والو کی عارضی تصویر",
    },
    featured: true,
  },
  {
    id: "p-oxygen-sensors",
    slug: "oxygen-sensors",
    name: { en: "Oxygen Sensors", ur: "آکسیجن سینسر" },
    category: "sensors",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Upstream and downstream positions", ur: "اوپر اور نیچے دونوں پوزیشن" },
      { en: "Honda, Toyota, Suzuki, Daihatsu, Nissan", ur: "ہونڈا، ٹویوٹا، سوزوکی، ڈائی ہاٹسو، نسان" },
    ],
    shortDescription: {
      en: "Genuine Japanese oxygen sensors — the usual fix for a rich-running engine and a lit check-engine light.",
      ur: "اصل جاپانی آکسیجن سینسر — انجن کے زیادہ پیٹرول پینے اور چیک انجن لائٹ کا عام حل۔",
    },
    condition: CONDITION,
    image: "/images/parts/oxygen-sensor.svg",
    imageAlt: {
      en: "Placeholder illustration of an oxygen sensor",
      ur: "آکسیجن سینسر کی عارضی تصویر",
    },
  },
  {
    id: "p-throttle-bodies",
    slug: "throttle-bodies",
    name: { en: "Throttle Bodies", ur: "تھروٹل باڈی" },
    category: "fuel-air",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Cable and drive-by-wire types", ur: "کیبل اور الیکٹرانک دونوں قسم" },
      { en: "660cc to 1800cc petrol", ur: "660cc سے 1800cc پیٹرول" },
    ],
    shortDescription: {
      en: "Complete throttle body units with the position sensor attached.",
      ur: "مکمل تھروٹل باڈی یونٹ، پوزیشن سینسر سمیت۔",
    },
    condition: CONDITION,
    image: "/images/parts/throttle-body.svg",
    imageAlt: {
      en: "Placeholder illustration of a throttle body",
      ur: "تھروٹل باڈی کی عارضی تصویر",
    },
  },
  {
    id: "p-fuel-rail-injectors",
    slug: "fuel-rails-injectors",
    name: { en: "Fuel Rails & Injectors", ur: "فیول ریل اور انجیکٹر" },
    category: "fuel-air",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Complete rails with injectors fitted", ur: "مکمل ریل، انجیکٹر لگے ہوئے" },
      { en: "Individual injectors also available", ur: "الگ انجیکٹر بھی دستیاب" },
    ],
    shortDescription: {
      en: "Fuel rails supplied complete with injectors, or injectors on their own.",
      ur: "فیول ریل انجیکٹر سمیت، یا صرف انجیکٹر الگ۔",
    },
    condition: CONDITION,
    image: "/images/parts/fuel-rail.svg",
    imageAlt: {
      en: "Placeholder illustration of a fuel rail with injectors",
      ur: "فیول ریل اور انجیکٹر کی عارضی تصویر",
    },
  },
  {
    id: "p-steering-racks",
    slug: "steering-rack-assemblies",
    name: { en: "Steering Rack Assemblies", ur: "اسٹیئرنگ ریک اسمبلی" },
    category: "steering",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Power and manual racks", ur: "پاور اور مینوئل ریک" },
      { en: "Electric power steering racks for 660cc", ur: "660cc کے لیے الیکٹرک پاور اسٹیئرنگ ریک" },
    ],
    shortDescription: {
      en: "Complete rack assemblies, sold as pulled — not stripped and re-sealed.",
      ur: "مکمل ریک اسمبلی، جیسی نکلی ہے ویسی ہی — کھول کر دوبارہ بند نہیں کی جاتی۔",
    },
    condition: CONDITION,
    image: "/images/parts/steering-rack.svg",
    imageAlt: {
      en: "Placeholder illustration of a steering rack assembly",
      ur: "اسٹیئرنگ ریک اسمبلی کی عارضی تصویر",
    },
    featured: true,
  },
  {
    id: "p-engine-accessories",
    slug: "starters-and-alternators",
    name: {
      en: "Starters & Alternators",
      ur: "سیلف اور آلٹرنیٹر",
    },
    category: "electrical",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Starter motors (self)", ur: "اسٹارٹر موٹر (سیلف)" },
      { en: "Alternators", ur: "آلٹرنیٹر" },
      { en: "660cc to 1800cc petrol engines", ur: "660cc سے 1800cc پیٹرول انجن" },
    ],
    shortDescription: {
      en: "Genuine Japanese engine accessories — starter motors and alternators, tested before they leave the shop.",
      ur: "اصل جاپانی انجن ایکسیسریز — سیلف اور آلٹرنیٹر، دکان سے جانے سے پہلے چیک کیے جاتے ہیں۔",
    },
    condition: CONDITION,
    image: "/images/parts/alternator.svg",
    imageAlt: {
      en: "Placeholder illustration of an alternator",
      ur: "آلٹرنیٹر کی عارضی تصویر",
    },
    featured: true,
  },
  {
    id: "p-catalytic-converters",
    slug: "catalytic-converters",
    name: { en: "Catalytic Converters", ur: "کیٹلیٹک کنورٹر" },
    category: "exhaust",
    makes: ["honda", "toyota", "suzuki", "daihatsu", "nissan"],
    fits: [
      { en: "Japanese petrol engines, 660cc to 1800cc", ur: "جاپانی پیٹرول انجن، 660cc سے 1800cc" },
    ],
    shortDescription: {
      en: "Catalytic converters pulled from Japanese units, with the original flanges intact.",
      ur: "جاپانی گاڑیوں سے نکالے گئے کیٹلیٹک کنورٹر، اصل فلینج سمیت۔",
    },
    condition: CONDITION,
    image: "/images/parts/catalytic-converter.svg",
    imageAlt: {
      en: "Placeholder illustration of a catalytic converter",
      ur: "کیٹلیٹک کنورٹر کی عارضی تصویر",
    },
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);

export const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

export const productsByCategory = (id: CategoryId) => products.filter((p) => p.category === id);

export const productsByMake = (id: MakeId) => products.filter((p) => p.makes.includes(id));

export const countByCategory = (id: CategoryId) => productsByCategory(id).length;
