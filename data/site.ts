import { tbd, type Localized } from "./types";

/**
 * Single source of truth for everything about the business.
 * Change a value here and it updates the header, footer, contact page,
 * JSON-LD schema, sitemap and every WhatsApp link.
 */

export const site = {
  /** TODO (client): confirm final brand naming — see `branding` below. */
  name: "Rehmat Autos",
  legalName: "Rehmat Autos",
  secondaryName: "Faizan Auto Parts by Rehmat Autos",
  /** The flyer also carries "(By Haris Butt)". Kept out of the UI until confirmed. */
  flyerAttribution: "By Haris Butt",
  googleListingName: "Rehmat Autos / Faizan Autos",

  tagline: {
    en: "Genuine Japanese Engine & Suspension Parts",
    ur: "اصل جاپانی انجن اور سسپنشن پارٹس",
  } satisfies Localized,

  /** Demo deployment URL. Swap for rehmatautos.pk when the domain is live. */
  url: "https://rehmatautos.vercel.app",

  address: {
    shop: "Shop #2, Hussain Center",
    building: "Haji Kaka Plaza",
    street: "Shah Jahan Road",
    area: "Bilal Ganj",
    city: "Lahore",
    region: "Punjab",
    country: "PK",
    countryName: "Pakistan",
    /** No postal code published for this address. */
    postalCode: undefined as string | undefined,
    plusCode: "H7HX+WVJ",
  },

  geo: { lat: 31.580043, lng: 74.29979 },

  contacts: [
    {
      id: "faizan",
      name: "Faizan Kamal",
      role: { en: "Parts & orders", ur: "پارٹس اور آرڈر" } satisfies Localized,
      display: "03XX-XXXXXXX",
      tel: "",
      whatsapp: undefined,
      primary: true,
    },
    {
      id: "usman",
      name: "Usman Butt",
      role: { en: "Workshop", ur: "ورکشاپ" } satisfies Localized,
      display: "03XX-XXXXXXX",
      tel: "",
      whatsapp: undefined,
      primary: false,
    },
  ],

  /**
   * All wa.me links are built from this number. Empty while the site is a
   * pitch: the owner's real contact details are not published until they
   * approve it, and every enquiry button stays a placeholder (href "#",
   * swallowed by PlaceholderLinks). Set the real number here to switch every
   * button on at once.
   */
  whatsappNumber: "",
  whatsappCatalogue: "#",

  /**
   * TODO (client): two addresses exist — faizanch7582@gmail.com and
   * businessfaizan397@gmail.com. Confirm which one is public before launch.
   */
  email: tbd("Which email address should be public? (see the two options above)"),

  socials: [
    {
      id: "facebook",
      label: "Facebook",
      /** Page is named "RA Genuine Auto Parts Platform". */
      href: "#",
    },
    { id: "tiktok", label: "TikTok", href: "#" },
    { id: "whatsapp", label: "WhatsApp Catalogue", href: "#" },
  ],

  hours: {
    /**
     * TODO (client): confirm calling hours. The old site reads "11Pm-8Pm",
     * almost certainly a typo for 11 AM – 8 PM.
     */
    calls: {
      en: "Calls 11 AM – 8 PM",
      ur: "کال کے اوقات: گیارہ بجے دن سے آٹھ بجے رات",
    } satisfies Localized,
    callsNeedsConfirming: true,
    /** Machine-readable for JSON-LD. Update together with the line above. */
    callsSchema: "Mo-Su 11:00-20:00",
    whatsapp: { en: "WhatsApp 24/7", ur: "واٹس ایپ چوبیس گھنٹے" } satisfies Localized,
    shop: {
      en: "Shop visits by appointment",
      ur: "دکان پر آنے سے پہلے وقت لے لیں",
    } satisfies Localized,
  },

  delivery: {
    lahore: {
      en: "Doorstep delivery and cash on delivery inside Lahore.",
      ur: "لاہور کے اندر گھر پر ڈیلیوری اور کیش آن ڈیلیوری۔",
    } satisfies Localized,
    other: {
      en: "Other cities are sent by cargo.",
      ur: "دوسرے شہروں میں کارگو کے ذریعے بھیجا جاتا ہے۔",
    } satisfies Localized,
  },

  coverage: {
    makes: ["Honda", "Toyota", "Suzuki", "Daihatsu", "Nissan"],
    engineRange: "660cc – 1800cc",
    yearRange: "2005 – 2025",
  },

  /** Open questions carried through to the README TODO list. */
  branding: {
    note: "TODO (client): confirm whether the site leads with 'Rehmat Autos', 'Faizan Auto Parts', or both, and whether '(By Haris Butt)' should appear publicly.",
  },
} as const;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&hl=en&output=embed`;

export const mapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;

export const addressOneLine = [
  site.address.shop,
  site.address.building,
  site.address.street,
  site.address.area,
  site.address.city,
  site.address.countryName,
].join(", ");

export const primaryContact = site.contacts.find((c) => c.primary) ?? site.contacts[0];
