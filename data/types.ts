/**
 * Shared types for all content in /data.
 *
 * Every piece of customer-facing text is a `Localized` value so the
 * English/Urdu toggle has nothing to fall back on and no string can be
 * forgotten in one language.
 */

export type Lang = "en" | "ur";

/** A string that exists in both languages. */
export type Localized = Record<Lang, string>;

/** Marks a value the client still has to confirm. Rendered visibly as a TODO. */
export type Tbd = {
  readonly __tbd: true;
  /** What we think the answer is, if anything. Shown greyed out. */
  guess?: Localized;
  /** What to ask the client. Appears in the README TODO list and in dev. */
  question: string;
};

export function tbd(question: string, guess?: Localized): Tbd {
  return { __tbd: true, question, guess };
}

export function isTbd(value: unknown): value is Tbd {
  return typeof value === "object" && value !== null && "__tbd" in value;
}

export type CategoryId =
  | "engines"
  | "suspension"
  | "ignition"
  | "sensors"
  | "fuel-air"
  | "steering"
  | "electrical"
  | "exhaust";

export type Category = {
  id: CategoryId;
  slug: string;
  name: Localized;
  blurb: Localized;
  /** Line-art key used by the PartIcon component. No stock imagery. */
  icon: IconName;
};

export type IconName =
  | "engine"
  | "suspension"
  | "sparkplug"
  | "sensor"
  | "injector"
  | "steering"
  | "alternator"
  | "exhaust";

export type Product = {
  id: string;
  slug: string;
  name: Localized;
  category: CategoryId;
  /** Free-text compatibility, e.g. "Daihatsu Mira L275 / Move". */
  fits: Localized[];
  /** Make keys from vehicles.ts, used by the catalogue filter. */
  makes: MakeId[];
  shortDescription: Localized;
  /** Longer copy for the product page. Optional. */
  detail?: Localized[];
  condition: Localized;
  image: string;
  imageAlt: Localized;
  featured?: boolean;
};

export type MakeId = "honda" | "toyota" | "suzuki" | "daihatsu" | "nissan";

export type Make = {
  id: MakeId;
  /** Text only — no manufacturer emblems anywhere on this site. */
  name: string;
  models: string[];
};

export type FaqItem = {
  id: string;
  question: Localized;
  answer: Localized;
  /** True when the answer itself is still pending client confirmation. */
  needsClient?: boolean;
};

export type SwapPackage = {
  id: string;
  name: Localized;
  tagline: Localized;
  includes: Localized[];
  excludes?: Localized[];
  recommended?: boolean;
};
