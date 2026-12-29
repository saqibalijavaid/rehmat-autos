# CLAUDE.md — Rehmat Autos

Demo site for a Bilal Ganj, Lahore used Japanese auto parts dealer and
workshop. Speculative: the client has seen a brief exchange, not this site.
Read `RESEARCH.md` before touching content and `README.md` before touching
structure.

This file wins over the workspace `CLAUDE.md` where they differ.

## Deliberate deviations from the workspace rules

- **Next.js, not plain HTML.** The workspace default for a cold-call prototype
  is one folder of hand-written HTML. The client asked for Next.js +
  TypeScript + Tailwind explicitly, so that the demo can grow into the real
  site without a rewrite. That was their call, made up front.
- **Light theme, not dark-only.** The flyer's palette is teal on white with
  deep navy ink. Dark would have been wrong for the brand.

Everything else follows the workspace playbook: no invented facts, WhatsApp as
the booking layer, token-based theming, photo-light by design, and copy that
does not read as AI-generated.

## Rules specific to this project

**No prices. Anywhere.** Every item is "Price on request". `npm run verify`
fails the build if anything matching `Rs <digits>` reaches the HTML. The client
quotes per part on WhatsApp and used-parts pricing moves weekly.

**No manufacturer emblems.** Honda, Toyota, Suzuki, Daihatsu and Nissan appear
as *text only*. No logos, no badges, no favicon-sized emblems. The footer
carries an explicit independent-dealer disclaimer. Never add "official" or
"authorised dealer" language.

**No invented reviews.** The reviews section is three cards that say they are
placeholders. Real Google reviews are a Phase 2 integration. Do not write a
testimonial, not even an obviously fake one.

**Unknowns get a `<Todo>`**, not a guess. On the pitch it renders as a quiet
"Details coming soon"; the question for the client stays in the code and the
README TODO list.

**Contact details are placeholders until the owner approves** (Dec 2026,
owner of Maltoki's decision). Phones show `03XX-XXXXXXX`, `whatsappNumber` is
empty and socials are `#`; every such button is swallowed by
`components/PlaceholderLinks.tsx`. Do not put the real numbers back without
being told. The footer carries the Maltoki Dev credit.

## Where things live

All content is in `/data` as typed files; `data/site.ts` is the single source
of truth for contact details. `data/i18n/ur.ts` is typed against `en.ts`, so a
missing Urdu key is a build error — keep it that way.

## Working on it

```bash
npm run lint && npm run typecheck     # React Compiler rules are on; fix, do not suppress
npm run build:static && npm run verify
```

`npm run verify` is the structural gate: dead links, dead anchors, missing
images, alt text, JSON-LD parsing, metadata, tag balance, i18n parity, prices.
Run it before claiming anything works.

Browser automation is unreliable in this environment. To look at the site,
serve `./out` and screenshot through an iframe fixed at 390px — headless Chrome
on macOS lays out at a wider viewport and silently crops, which reads as a
phantom overflow bug. There is a note on this in the session history; do not
re-diagnose it.

## Gotchas already paid for

- **Tailwind v4 has no `font-600` utility.** Use `font-semibold` / `font-bold`.
  `font-NNN` compiles to nothing and fails silently.
- **`hidden sm:inline-flex` loses** on a component whose base class already
  sets `inline-flex`. Wrap it in a `<div className="hidden sm:block">` instead.
- **Urdu line-height rules must sit outside `@layer`.** Inside `@layer base`
  they lose to Tailwind's `leading-*` utilities and Nastaliq lines collide.
- **`.latin` is only for strings that are always Latin** — phone numbers, plus
  codes, year ranges. Putting it on a localised string forces LTR and reverses
  the Urdu word order.
- **Contrast:** the `#1A9BB5` brand teal is 3.28:1 on white, and `#25D366` is
  1.98:1 — neither works behind white text. Filled teal buttons use `teal-600`;
  WhatsApp buttons keep `#25D366` with a navy label. Do not "fix" these back.
