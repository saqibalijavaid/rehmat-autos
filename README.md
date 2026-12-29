# Rehmat Autos — demo website

A demo site for **Rehmat Autos** (also trading as *Faizan Auto Parts*), a
genuine Japanese used auto parts dealer and workshop at Shop #2, Hussain
Center, Haji Kaka Plaza, Shah Jahan Road, Bilal Ganj, Lahore.

Built to be shown to the client. If they like it, it becomes the real site —
so the structure, data layer and content model are the ones the full build
would use, not demo scaffolding to be thrown away.

**Live demo:** <https://rehmatautos.vercel.app>

**Status:** proposal awaiting the owner's review. Every unconfirmed fact reads
*"Details coming soon"* on the page rather than being guessed at, and the
phone numbers, WhatsApp number and social links are placeholders until the
owner approves the site. See [TODOs](#todos-for-the-client) and
[Going live](#going-live).

Designed and developed by [Maltoki Dev](https://maltoki.dev).

Because those unconfirmed facts are still on the page, the site is deliberately
kept out of search until the client signs off. Three things enforce it and must
be changed together: the `disallow` rule in `app/robots.ts`, the `robots` block
in `app/layout.tsx`, and the `X-Robots-Tag` header in `vercel.json`. The URL
still works when sent to someone directly.

Pushes to `main` deploy to production automatically; pull requests get their
own preview URL.

---

## Run it locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Node 20+ (built and verified on Node 22).

| Script | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build (Vercel target) |
| `npm run build:static` | Static export to `./out` — plain HTML, any host |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint, including the React Compiler rules |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run verify` | Structural check over `./out` — see [Verifying](#verifying) |

---

## Deploy

### Vercel (recommended)

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production
```

No environment variables, no database, no API keys. Every page is prerendered
at build time, so the whole site is served as static files from the edge.

Before going live, set the real domain in **one place** — `data/site.ts`:

```ts
url: "https://rehmatautos.pk",
```

That value feeds `sitemap.xml`, `robots.txt`, every canonical URL, the Open
Graph tags and the JSON-LD schema.

### Any other static host

```bash
npm run build:static   # writes ./out
```

`./out` is a plain folder of HTML, CSS, JS and images. Upload it anywhere —
Netlify, Cloudflare Pages, cPanel, or a USB stick for the client.

Two caveats, both verified rather than assumed:

1. **Clean URLs.** Pages export as `workshop.html`, not `workshop/index.html`.
   Vercel, Netlify and Cloudflare Pages resolve `/workshop` to it
   automatically. A bare file server (nginx without `try_files`, Apache
   without `MultiViews`, `python -m http.server`) will not — it serves a
   directory listing for `/workshop` instead. Either configure extensionless
   routing, or set `trailingSlash: true` in `next.config.ts` to export
   `workshop/index.html`, which works everywhere.
2. **The social card** is emitted as `out/opengraph-image`, with no file
   extension. Vercel serves it with the right `Content-Type`; a plain file
   host may not. If you deploy statically and social previews matter, rename
   it to `opengraph-image.png` and point the metadata at it.

Neither affects the Vercel deployment.

---

## Where to edit content

Nothing that a non-developer would want to change lives in a component. It is
all in `/data`, as typed files.

| File | What lives there |
|---|---|
| **`data/site.ts`** | **Start here.** Phone numbers, WhatsApp number, address, coordinates, hours, socials, delivery terms. Change a number here and it updates the header, footer, contact page, every WhatsApp link and the JSON-LD schema. |
| `data/products.ts` | The 12 catalogue items — name, category, compatibility, description, image, condition. |
| `data/categories.ts` | The 8 part categories and their line icons. |
| `data/vehicles.ts` | Makes, models, years and part types for the Part Finder dropdowns. |
| `data/swap.ts` | Engine swap packages, the two fitting options, the four process steps. |
| `data/warranty.ts` | The three guarantees. |
| `data/faq.ts` | The 10 FAQ entries. |
| `data/i18n/en.ts` | Every English UI string. |
| `data/i18n/ur.ts` | Every Urdu UI string. |

### Bilingual content

Everything customer-facing exists in both languages.

- **UI chrome** (buttons, labels, section headings) lives in `data/i18n/`.
- **Content that belongs to a thing** — a product name, an FAQ answer, a
  category blurb — lives with that thing as a `Localized` value:

  ```ts
  name: { en: "Ignition Coils", ur: "اگنیشن کوائل" }
  ```

`data/i18n/ur.ts` is typed against `en.ts`. **If you add an English key and
forget the Urdu one, `npm run build` fails.** That is on purpose — it is the
only reliable way to stop an English string leaking into the Urdu layout.

The visitor's choice is stored in `localStorage`. The server always renders
English, so the static HTML that Google indexes is stable; the stored choice is
applied on hydration.

### Prices

**There are none, anywhere, and this is deliberate.** Every item reads *"Price
on request"* and every button opens WhatsApp. The client quotes per part and
per car, and inventing a figure in a demo is the fastest way to lose their
trust. `npm run verify` fails the build if anything resembling a hard-coded
price appears in the HTML.

### WhatsApp links

While the site is a proposal, `site.whatsappNumber` is empty, so every
WhatsApp, call and social button points at `#` and
`components/PlaceholderLinks.tsx` makes the tap do nothing. The buttons look
and sit exactly where the real ones will.

Every form and CTA composes a `wa.me` link in the browser. There is no backend,
no database and no mail provider — the demo is fully functional the moment it
loads, which is the strongest thing to show on a call.

All links go through one helper, `lib/whatsapp.ts`:

```ts
buildWhatsAppLink("I need a strut for a Mira 2014")
// → https://wa.me/923240478300?text=...%20(via%20website)
```

Every message is tagged **`(via website)`**, so the client can see at a glance
which enquiries the site produced. That single metric is what justifies the
full build.

---

## Structure

```
app/                     routes, metadata, sitemap, robots, OG image
  page.tsx               home
  parts/                 catalogue + [slug] detail pages
  workshop/ about/ contact/
components/
  home/                  the home page sections
  pages/                 page bodies for the inner routes
  ui.tsx                 buttons, containers, section headers
  LangProvider.tsx       language state (localStorage)
  PartFinder.tsx         the four-dropdown → WhatsApp finder
data/                    all content (see above)
lib/
  whatsapp.ts            buildWhatsAppLink and the message builders
  seo.ts                 per-page metadata + JSON-LD
public/images/           placeholders — see public/images/README.md
scripts/verify.mjs       structural check
```

Pages are Server Components (metadata and JSON-LD stay out of the client
bundle); the sections inside them are Client Components so the language toggle
can work. Both are prerendered to static HTML at build time, so the language
feature costs nothing in SEO.

---

## Design notes

- **Brand colours** from the client's flyer: teal `#1A9BB5`, deep navy
  `#1B2A4A`, white and very light grey surfaces. WhatsApp green `#25D366` is
  reserved for WhatsApp actions and used nowhere else.
- **Contrast.** Every text/background pair in the site clears WCAG AA (4.5:1),
  verified by calculation. Two consequences worth knowing:
  - Filled teal buttons use `teal-600`, not the `#1A9BB5` brand accent, which
    is only 3.28:1 against white. `#1A9BB5` is still the accent for the
    diamond, rules and eyebrows on dark.
  - WhatsApp buttons keep `#25D366` exactly — instant recognition is the whole
    point — but the label and icon are navy, because white on that green is
    1.98:1.
- **Type:** Archivo for headings (a plain grotesque with the weight of shop
  signage) and Public Sans for body text. Section labels are sentence case,
  not spaced-out capitals.
- **Deliberately plain** (Dec 2026 restyle, to stop it reading as a
  template): no background grid, no decorative rules under headings, no big
  "01 / 02" step numbers, no tick-mark badges, no hatch patterns and no
  fade-in on scroll.
- **No stock imagery, no manufacturer logos**, no emoji, no gradient blobs.
  Icons are hand-authored SVG; textures are drawn in CSS.
- **Urdu** renders RTL in Noto Nastaliq Urdu, with its own line-height and type
  scale. Nastaliq is far taller than a Latin face and collides at Latin line
  heights. Those rules sit outside `@layer` in `globals.css` on purpose, so
  Tailwind's `leading-*` utilities cannot override them. The Urdu font is not
  preloaded, so English visitors never pay for it.
- **Mobile first.** Every tap target is at least 44px. Most of this traffic
  arrives from WhatsApp and Facebook on a cheap Android phone.

---

## Verifying

```bash
npm run build:static && npm run verify
```

`scripts/verify.mjs` reads `./out` and checks the things that actually break a
live demo: dead internal links, dead `#` anchors, missing images, `<img>`
without `alt`, JSON-LD that does not parse, missing meta description /
canonical / `og:title`, more or fewer than one `<h1>` per page, unbalanced
tags, leaked `undefined` / `NaN`, hard-coded prices, and English/Urdu key
parity. It exits non-zero on any failure, so it can gate a deploy.

Current state: **19 pages, 377 internal links, 29 images, 0 problems.**

### Looking at it

Headless Chrome on macOS lays out at a wider viewport than `--window-size`
suggests and then crops the screenshot, which looks exactly like a horizontal
overflow bug and is not one. To see real mobile rendering, serve `./out` and
load the page in an iframe pinned to 390px. Note that `html.h-full` +
`body.min-h-full` means the layout stretches to the iframe's height, so size
the iframe to the page, not to some large number, or the footer ends up
thousands of pixels down.

### Page weight

First load of the home page, gzipped: **~236 KB** (209 KB JS, 9 KB CSS, 18 KB
HTML). Most of that is the React runtime, which is the cost of the Next.js
stack the client asked for. The Urdu font is not preloaded, so English
visitors never download Nastaliq; only Public Sans and Archivo are preloaded.

---

## TODOs for the client

These are the open questions. Each one appears on the site as *"Details coming
soon"* rather than a guess (`components/Todo.tsx`).

### Facts to confirm

1. **Brand naming.** Does the site lead with *Rehmat Autos*, *Faizan Auto
   Parts*, or both? Should *"(By Haris Butt)"* from the flyer appear publicly?
   — `data/site.ts` › `name`, `secondaryName`, `branding`
2. **Public email.** Two exist: `faizanch7582@gmail.com` and
   `businessfaizan397@gmail.com`. Which one goes on the site?
   — `data/site.ts` › `email`
3. **Calling hours.** The old site reads *"11Pm-8Pm"*, almost certainly a typo.
   The site currently assumes **11 AM – 8 PM**. Confirm before launch — wrong
   hours in a Google knowledge panel cost real calls.
   — `data/site.ts` › `hours.calls` and `hours.callsSchema`
4. **"Non-Repair Guarantee"** — confirm the exact wording and what it covers.
   Currently phrased as *"sold as they came out of the donor car — unopened and
   never repaired before sale."*
   — `data/warranty.ts`
5. **Payment methods.** Cash on delivery inside Lahore is confirmed. What else
   is accepted — bank transfer, Easypaisa, JazzCash?
   — `data/faq.ts` › `payment-methods`
6. **Returns and exchanges.** What is the actual policy beyond the road-test
   and check warranties?
   — `data/faq.ts` › `returns`
7. **Model lists.** `data/vehicles.ts` lists the cars common in Lahore for
   2005–2025. Prune anything never stocked and add anything missing.

### Assets to collect

8. **Logo file.** The wordmark and teal diamond are drawn in
   `components/Logo.tsx`. Replace with the real artwork when it arrives.
9. **Photos.** Full shot list in [`public/images/README.md`](public/images/README.md).
   Shop front, workshop bay, engines on stands, team, and one per catalogue
   item. This is the single biggest visual upgrade available.
10. **Google Business Profile access** — needed to pull the real reviews that
    replace the three labelled placeholder cards. No testimonials have been
    written; inventing them was not an option.
11. **Full stock list.** The catalogue here is a deliberate 12-item sample.

### Decisions

12. **Prices.** Nothing is published. Confirm whether any category should carry
    an indicative price, or whether everything stays "ask on WhatsApp".
13. **Domain.** `rehmatautos.pk` suggested. Once chosen, set `url` in
    `data/site.ts`.

### Content already corrected

- *Geniune* → **Genuine**, *Mechinic* → **Mechanic** (from the old site).
- The catalogue's **"VTEC sensor"** is listed under its correct name, **VVT-i
  oil control valve**. VTEC is a Honda system; the part is Toyota's. The
  product page explains the distinction, which is itself a trust signal.
- No *"official"* or *"authorised dealer"* language anywhere — the footer
  carries an explicit independent-dealer disclaimer.
- No unverifiable superlatives.

---

## Going live

When the owner approves, three changes switch the proposal into the real site:

1. **Contact details** in `data/site.ts`: `contacts[].display` and `tel`,
   `whatsappNumber`, `whatsappCatalogue` and `socials[].href`. Every call,
   WhatsApp and social button comes alive at once.
2. **Search.** Remove the `disallow` rule in `app/robots.ts`, the `robots`
   block in `app/layout.tsx` and the `X-Robots-Tag` header in `vercel.json`.
3. **Domain.** Set `url` in `data/site.ts` to the real domain.

---

## Phase 2 — what the full website adds

The demo stops where a demo should. These are the things worth building once
the client is in.

**Inventory**
- Admin panel / CMS for stock, so the client adds and removes parts without a
  developer. Likely a headless CMS with the existing `/data` shape as the
  schema — the content model is already the right one.
- Real photos and real availability per item, replacing "Price on request"
  where the client wants a figure shown.
- Sync with the existing **WhatsApp Business catalogue**, so stock is
  maintained in one place rather than two.

**Trust and reach**
- **Google Business Profile integration** — live reviews and rating pulled into
  the reviews section, replacing the placeholder cards, plus a review-request
  flow after a sale.
- **Blog for SEO.** This category is won on long-tail search. *"Signs your Mira
  engine needs replacing"*, *"How much does an engine swap cost in Lahore"*,
  *"Genuine Japanese vs local suspension parts"*. Each post is a page ranking
  for a question customers already type.

**Operations**
- **Enquiry tracking.** Every WhatsApp message already carries `(via website)`.
  Phase 2 turns that into a proper log — which part, which page, which day —
  so the site's contribution is measurable rather than anecdotal.
- **Order and delivery status** for cargo shipments outside Lahore.

**Infrastructure**
- **Analytics** — Vercel Analytics or GA4, with WhatsApp clicks as the
  conversion event.
- **Custom domain** (`rehmatautos.pk`) with email on the same domain, so the
  business stops handing out Gmail addresses.
- Light mode. The token layer is already structured for it; it is a small
  addition rather than a rewrite.
