/**
 * English UI strings. This file is the source of truth for the shape of the
 * dictionary — ur.ts is typed against it, so a missing Urdu key fails the build.
 *
 * Content that belongs to a *thing* (a product, a category, an FAQ answer)
 * lives with that thing in /data as a `Localized` value. Only chrome and
 * section copy lives here.
 */

const en = {
  meta: {
    localeName: "English",
    otherLocaleName: "اردو",
    dir: "ltr",
  },

  nav: {
    home: "Home",
    parts: "Parts",
    workshop: "Workshop",
    about: "About",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    skipToContent: "Skip to content",
  },

  common: {
    call: "Call",
    callNow: "Call now",
    whatsapp: "WhatsApp",
    whatsappUs: "WhatsApp us",
    whatsappCatalogue: "WhatsApp catalogue",
    enquire: "Ask on WhatsApp",
    priceOnRequest: "Price on request",
    askForPrice: "Ask on WhatsApp",
    viewDetails: "View details",
    getDirections: "Get directions",
    openInMaps: "Open in Google Maps",
    byAppointment: "Visits by appointment",
    condition: "Condition",
    fits: "Fits",
    category: "Category",
    toConfirm: "To be confirmed with the client",
    toConfirmShort: "To confirm",
    phone: "Phone",
    email: "Email",
    hours: "Hours",
    address: "Address",
    followUs: "Follow",
    quickLinks: "Quick links",
    makes: "Honda · Toyota · Suzuki · Daihatsu · Nissan",
    required: "required",
    optional: "optional",
    readMore: "Read more",
  },

  home: {
    hero: {
      eyebrow: "Bilal Ganj, Lahore",
      title: "Genuine Japanese Engine & Suspension Parts",
      subtitle: "Honda · Toyota · Suzuki · Daihatsu · 660cc–1800cc · 2005–2025",
      findPart: "Find my part",
      whatsapp: "WhatsApp us",
      note: "Send your car's make, model and year, we reply with photos and a price.",
      spec: {
        makes: "Makes",
        engineRange: "Engine range",
        modelYears: "Model years",
        condition: "Condition",
        conditionValue: "Genuine Japanese, used",
        workshop: "Workshop",
        workshopValue: "Mechanic + electrician on-site",
      },
    },
    trust: {
      nonRepair: "Non-Repair Guarantee",
      roadTest: "7-Day Road Test Warranty",
      workshop: "Workshop on-site",
      delivery: "Delivery all Pakistan",
    },
    finder: {
      eyebrow: "Part finder",
      title: "Tell us what you are looking for",
      body: "Four taps and it opens WhatsApp with the message already written. No form to submit, no waiting for an email.",
      make: "Make",
      model: "Model",
      year: "Year",
      part: "Part type",
      selectMake: "Select make",
      selectModel: "Select model",
      selectYear: "Select year",
      selectPart: "Select part",
      selectMakeFirst: "Select a make first",
      submit: "Ask on WhatsApp",
      preview: "Your message",
      incomplete: "Pick all four to continue",
    },
    categories: {
      eyebrow: "What we stock",
      title: "Browse by part",
      viewAll: "See the full catalogue",
      itemsOne: "1 item",
      itemsMany: "items",
    },
    featured: {
      eyebrow: "Moving fastest",
      title: "Parts people ask for most",
      viewAll: "All parts",
    },
    swap: {
      eyebrow: "Engine swap service",
      title: "Engine swaps, done two ways",
      body: "Our own mechanic fits the engine, at our workshop, or at yours anywhere in Lahore with the fare fixed in advance.",
      urduLine: "انجن تبدیلی کا کام ہمارا اپنا مکینک کرتا ہے۔ گاڑی ہماری ورکشاپ لے آئیں، یا لاہور میں کہیں بھی آپ کی ورکشاپ پر مکینک بھیج دیتے ہیں، کرایہ پہلے ہی طے ہو جاتا ہے۔",
      includes: "Included",
      notIncluded: "Not included",
      recommended: "Most taken",
      price: "Price on request",
      askPackage: "Ask about this package",
      processTitle: "How the job runs",
      optionsTitle: "Where the work happens",
    },
    how: {
      eyebrow: "How it works",
      title: "Three steps, start to finish",
      step1Title: "Message us",
      step1Body: "Send your car's make, model and year on WhatsApp, with the part you need.",
      step2Title: "Photos and a price",
      step2Body: "We send photos or a video of the actual part in stock, then the price.",
      step3Title: "Delivery or fitting",
      step3Body: "Doorstep delivery in Lahore, cargo elsewhere, or bring the car in and we fit it.",
    },
    warranty: {
      eyebrow: "Guarantees",
      title: "What you are covered for",
      deliveryTitle: "Delivery",
    },
    reviews: {
      eyebrow: "Customers",
      title: "What customers say",
      placeholderLabel: "Placeholder",
      placeholderBody:
        "Customer review, to be replaced with real Google reviews once the Google Business Profile is connected.",
      note: "We have not written any reviews for you. These three slots fill with your real Google reviews, pulled live, as part of the full build.",
    },
    location: {
      eyebrow: "Find us",
      title: "Shop #2, Hussain Center: Bilal Ganj",
      body: "Haji Kaka Plaza, Shah Jahan Road. Message before you come so the part is out and ready.",
      plusCode: "Plus code",
      mapTitle: "Map showing the shop location in Bilal Ganj, Lahore",
    },
    faq: {
      eyebrow: "Questions",
      title: "Asked often",
    },
  },

  parts: {
    title: "Parts catalogue",
    intro:
      "Genuine Japanese used parts for Honda, Toyota, Suzuki, Daihatsu and Nissan. Every item is quoted on WhatsApp, send your car details and we confirm fitment before anything ships.",
    searchLabel: "Search parts",
    searchPlaceholder: "Engine, strut, coil, sensor…",
    makeLabel: "Make",
    categoryLabel: "Category",
    allMakes: "All makes",
    allCategories: "All categories",
    resultsOne: "1 part",
    resultsMany: "parts",
    clear: "Clear filters",
    noResultsTitle: "Nothing matches that",
    noResultsBody:
      "The catalogue here is a sample. If you cannot see your part, ask on WhatsApp, most of the stock is not listed yet.",
    noResultsCta: "Ask on WhatsApp",
    demoNote:
      "This is a 12-item sample of the stock. The full build lists everything, with real photos and live availability.",
  },

  product: {
    back: "All parts",
    enquire: "Ask about this part on WhatsApp",
    enquireShort: "Ask on WhatsApp",
    makesLabel: "Makes",
    priceLabel: "Price",
    compatibility: "Compatibility",
    compatibilityNote: "Confirm the exact fitment with us before ordering, send your chassis number if you have it.",
    warrantyTitle: "Your cover on this part",
    deliveryTitle: "Delivery",
    relatedTitle: "Also in this category",
    galleryNote: "Photo to be supplied by the client",
    notFound: "That part is not in the demo catalogue.",
  },

  workshop: {
    title: "Workshop",
    intro:
      "A mechanic and an electrician work out of the shop in Bilal Ganj. Engine swaps, suspension work and the electrical faults that come with them.",
    servicesTitle: "What we do",
    services: {
      mechanicalTitle: "Mechanical",
      mechanicalBody:
        "Engine work, assembly swaps and the mechanical side of anything we sell. Our own mechanic, not a contractor.",
      electricalTitle: "Electrical",
      electricalBody:
        "An electrician on-site. Most of the extra faults found during an engine swap are electrical, and they get dealt with on the spot.",
      swapTitle: "Engine swap",
      swapBody:
        "Complete assembly swaps in two packages, at our workshop or at yours anywhere in Lahore.",
      suspensionTitle: "Suspension",
      suspensionBody:
        "Struts, shocks, coils, knuckles and brake assemblies, supplied and fitted.",
    },
    bookTitle: "Book the workshop",
    bookBody:
      "Fill this in and it opens WhatsApp with the details already written. Nothing is sent to a server, the message goes straight to Faizan.",
    form: {
      name: "Your name",
      namePlaceholder: "Name",
      phone: "Phone number",
      phonePlaceholder: "03xx-xxxxxxx",
      car: "Car",
      carPlaceholder: "e.g. Daihatsu Mira 2014",
      service: "What do you need?",
      problem: "What is the problem?",
      problemPlaceholder: "Describe it in a line or two: Urdu is fine",
      date: "Preferred date",
      submit: "Send on WhatsApp",
      errors: {
        name: "Please add your name",
        phone: "Please add a phone number",
        car: "Please add the car",
      },
      noBackend: "No account needed. This opens WhatsApp, you send the message yourself.",
      serviceOptions: {
        swap: "Engine swap",
        mechanical: "Mechanical work",
        electrical: "Electrical fault",
        suspension: "Suspension work",
        diagnosis: "Not sure, needs a look",
      },
    },
  },

  about: {
    title: "About Rehmat Autos",
    lead: "A parts shop and workshop in Bilal Ganj, Lahore, dealing in genuine Japanese used parts.",
    storyTitle: "What we do",
    story1:
      "We deal in genuine Japanese used parts, engines and engine assemblies, suspension, and the mechanical and electrical parts that go with them. Honda, Toyota, Suzuki, Daihatsu 660cc and Nissan 660cc, from 660cc up to 1800cc, model years 2005 to 2025.",
    story2:
      "Parts are sold as they came out of the donor car: unopened, never repaired before sale. That is the Non-Repair Guarantee, and it is the reason customers who have been burned by rebuilt units come to us.",
    story3:
      "There is a mechanic and an electrician in the shop, so a part we sell can be fitted the same visit. For engine swaps we either take the car in at Bilal Ganj or send a mechanic to your own workshop anywhere in Lahore.",
    ganjTitle: "Why Bilal Ganj",
    ganjBody:
      "Bilal Ganj is where Lahore buys used Japanese parts. Being in the market means stock turns over quickly, prices stay honest, and a part we do not have on the shelf is usually a short walk away. It also means you can come and look at what you are buying before you pay for it.",
    teamTitle: "Who you will speak to",
    hoursTitle: "Hours",
    photoNote: "Shop and workshop photos to be supplied by the client",
  },

  contact: {
    title: "Contact",
    lead: "WhatsApp is answered around the clock. Calls are taken 11 AM to 8 PM.",
    callTitle: "Call",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Fastest way to get a price. Send your car's make, model and year.",
    catalogueBody: "Browse the WhatsApp catalogue",
    emailTitle: "Email",
    visitTitle: "Visit the shop",
    socialTitle: "Social",
    mapTitle: "Map showing the shop location in Bilal Ganj, Lahore",
  },

  footer: {
    blurb:
      "Genuine Japanese used parts and an on-site workshop in Bilal Ganj, Lahore. 660cc to 1800cc, 2005 to 2025.",
    rights: "All rights reserved.",
    demoNotice: "Demo website, built for review, not yet live.",
    builtBy: "Designed and developed by",
    disclaimer:
      "Independent parts dealer. Not an authorised dealer or agent of any vehicle manufacturer. Make and model names are used to describe fitment only.",
  },

  floating: {
    label: "WhatsApp us",
    aria: "Open WhatsApp to message Rehmat Autos",
  },

  todo: {
    badge: "TODO",
    aria: "Needs confirming with the client",
    comingSoon: "Details coming soon",
  },
} as const;

/**
 * Widens the `as const` literal types to plain strings, so ur.ts must supply
 * every key but is free to supply different text. Missing or misspelled keys
 * in ur.ts become type errors.
 */
type Widen<T> = T extends string ? string : { -readonly [K in keyof T]: Widen<T[K]> };

export type Dictionary = Widen<typeof en>;

export default en;
