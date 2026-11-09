# Images to collect from the client

Every image in this folder is a **placeholder**: a flat surface, a hairline
frame, a hand-drawn line icon and a label. None of them is a stock photo, and
that is deliberate — a stock engine bay that obviously is not the Bilal Ganj
shop undercuts the whole pitch.

Each placeholder is `800 × 600` (4:3). Real photos dropped in at the same
ratio need **no layout changes** — the slots are fixed-ratio and the images
are `object-cover`.

## How to swap a photo in

1. Save the client's photo as `.jpg` (quality ~80) at **1600 × 1200** or larger.
2. Overwrite the placeholder, keeping the same filename but a `.jpg` extension.
3. Update the `image:` path in `data/products.ts` (or the `<Image src>` in the
   page) from `.svg` to `.jpg`.
4. In `next.config.ts`, remove `images.unoptimized` so Vercel optimises the
   real photos. The `<Image>` components do not change.

---

## Shot list

### Priority 1 — the shop itself

| File | What to ask for |
|---|---|
| `shop/shop-front.svg` | The storefront from the street, signage legible. Daylight. This is the single most valuable photo — it proves the business is real. |
| `shop/workshop-bay.svg` | The workshop with a car in it, mechanic working. Wide enough to show it is a real bay. |
| `shop/engines-on-stand.svg` | Engines lined up on stands or on the floor. Shows depth of stock better than any sentence of copy. |
| `shop/team.svg` | Faizan and Usman at the counter. Needs their consent. |

### Priority 2 — parts

One photo per catalogue item. Shot on a clean floor or bench, even light, part
filling the frame. A phone camera is fine; good light matters more than the
camera.

| File | Part |
|---|---|
| `parts/engine-assembly.svg` | Complete petrol engine assembly |
| `parts/suspension-assembly.svg` | Daihatsu 660cc suspension assembly (Mira / Move) |
| `parts/suspension-parts.svg` | Assorted struts, shocks, coils, knuckles |
| `parts/spark-plugs.svg` | Iridium plug set — show an 8-plug set for the i-DSI |
| `parts/ignition-coil.svg` | Ignition coils |
| `parts/oil-control-valve.svg` | Toyota 1.3 VVT-i oil control valve |
| `parts/oxygen-sensor.svg` | Oxygen sensor |
| `parts/throttle-body.svg` | Throttle body |
| `parts/fuel-rail.svg` | Fuel rail with injectors |
| `parts/steering-rack.svg` | Steering rack assembly |
| `parts/alternator.svg` | Starter motors and alternators together |
| `parts/catalytic-converter.svg` | Catalytic converter |

### Also useful

- Short vertical video of stock on the shelves — reusable on TikTok and the
  WhatsApp catalogue, not only the site.
- A photo of a car mid-engine-swap. Proof of the workshop claim.

---

## Rules these images follow

- **No manufacturer emblems.** Honda, Toyota, Suzuki, Daihatsu and Nissan
  appear as text only, anywhere on the site. Using their logos would imply an
  official relationship that does not exist.
- **No number plates.** If a customer's car appears in a photo, the plate is
  blurred or cropped out.
- **No stock photography.** If there is no real photo yet, the placeholder
  stays — and says so.

## Generated files

- `og.svg` — unused by the site; kept as a reference for the social card.
  The live card is generated at build time by `app/opengraph-image.tsx` as a
  real 1200×630 PNG.
