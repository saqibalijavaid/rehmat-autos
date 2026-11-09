# Rehmat Autos — research

Everything known about the business before building, and where it came from.
Written 10 November 2026.

**Unlike the other prototypes in this workspace, this one did not start from a
cold Google Business Profile.** The client supplied a detailed brief — flyer
copy, contact numbers, warranty terms, engine swap packages and a catalogue
list. So most rows below are "From client brief" rather than independently
verified. That distinction matters: a client brief is a *claim*, and the three
items marked **Conflict** or **Assumed** are exactly where a brief is least
reliable.

---

## The business

| Field | Value | Confidence |
|---|---|---|
| Name | Rehmat Autos | From client brief |
| Secondary name | Faizan Auto Parts by Rehmat Autos | From client brief |
| Flyer also carries | "(By Haris Butt)" | From client brief — **unresolved** |
| Google listing name | "Rehmat Autos / Faizan Autos" | From client brief |
| Facebook page name | "RA Genuine Auto Parts Platform" | From client brief |
| Address | Shop #2, Hussain Center, Haji Kaka Plaza, Shah Jahan Road, Bilal Ganj, Lahore | From client brief |
| Plus code | H7HX+WVJ | From client brief |
| Coordinates | 31.580043, 74.29979 | From client brief |
| Phone (primary) | 0324-0478300 — Faizan Kamal | From client brief |
| Phone (second) | 0322-4672565 — Usman Butt | From client brief |
| WhatsApp | 923240478300 | From client brief |
| WhatsApp catalogue | wa.me/c/923240478300 | From client brief |
| Facebook | facebook.com/FaizanKamal11 | From client brief |
| TikTok | @rehmat.autos.bila | From client brief |
| Email | Two addresses exist | **Unresolved** — see below |
| Calling hours | "11Pm-8Pm" on the old site | **Conflict** — see below |
| WhatsApp hours | 24/7 | From client brief |
| Shop visits | By appointment | From client brief |
| Website | An old site exists, with typos | From client brief |
| Reviews / rating | Not supplied | **Not available** |
| Years trading | Unknown | Not published anywhere |
| Prices | Not supplied, deliberately | See below |

### Four names, one business

The brief gives *Rehmat Autos*, *Faizan Auto Parts*, *"(By Haris Butt)"* and
the Facebook page name *RA Genuine Auto Parts Platform*. That is four public
identities for one shop, which is common for Bilal Ganj traders but bad for
search: Google cannot consolidate authority across four names.

The site leads with **Rehmat Autos** and carries *Faizan Auto Parts* as a
secondary line. Haris Butt is held out of the UI entirely until someone
confirms who that is and whether the name should be public.

**This is the single most valuable thing to resolve on the call** — it is a
business decision, not a design one, and it changes the domain, the Google
listing and the Facebook page name together.

### The hours conflict

The old site reads **"11Pm-8Pm"**. Read literally that is 11 PM to 8 PM, which
is not a thing. Almost certainly **11 AM – 8 PM**.

The site uses 11 AM – 8 PM with a visible `TODO` badge, and the same assumption
is written into the JSON-LD `openingHours`. Wrong hours in a Google knowledge
panel send customers to a closed shop, so this gets confirmed before launch,
not after.

### The email

Two addresses: `faizanch7582@gmail.com` and `businessfaizan397@gmail.com`.
Neither is published on the site — the contact page shows a `TODO` badge where
the address goes. Publishing the wrong one on a page Google indexes is harder
to undo than leaving it blank for a week.

### Prices

None were supplied, and the brief explicitly says to ask on WhatsApp. So the
site carries **no figures at all**. Every item reads "Price on request", every
CTA opens WhatsApp, and the verification script fails the build if anything
resembling a price appears in the HTML.

This is the right answer commercially as well as honestly: used-parts pricing
moves with what came off the last container, and a stale number on a website
costs more trust than no number at all.

---

## What they actually sell

From the brief, treated as reliable because it is the client describing their
own trade:

- **Genuine Japanese used parts** — engines and engine assemblies, suspension,
  mechanical and electrical parts.
- **Makes:** Honda, Toyota, Suzuki, Daihatsu (660cc), Nissan (660cc).
- **Range:** 660cc to 1800cc, model years 2005 to 2025.
- **In-house workshop** with both a mechanic and an electrician.

### Warranty terms, as given

1. **Non-Repair Guarantee** — parts sold unopened, never repaired before sale.
   The brief flags the exact meaning as unconfirmed, so the site paraphrases it
   carefully and marks it `TODO`.
2. **7-day road test warranty.**
3. **1-day check warranty** on electrical parts.

These three are the strongest content in the entire brief. Used-parts buyers in
Lahore have been burned by rebuilt units sold as pulled; a shop that leads with
"we never opened it" is answering the objection before it is raised. They get a
trust strip under the hero, a section of their own, and a box on every product
page.

### Engine swap

Two fitting options — at their workshop, or their mechanic sent to the
customer's own workshop anywhere in Lahore with the fare **fixed in advance**.
That last detail is worth more than it looks: unpredictable call-out charges
are a standard complaint in this trade.

Two packages:

- **Complete** — assembly, fitting, oil, filter, radiator wash, pipe wash, coolant.
- **Basic** — assembly and fitting only.

Process: book a day ahead, fix the package a day ahead, their job is the
assembly swap only, anything else found (usually electrical) is charged
separately, work and parts under guarantee.

The "anything else is charged separately" line is unusually honest for the
category and is kept verbatim in substance. It prevents the argument that
otherwise happens on collection day.

### Delivery

Doorstep delivery and cash on delivery **inside Lahore only**. Other cities go
by cargo. Stated plainly on the site rather than buried, because "do you
deliver to Faisalabad" is a question that otherwise costs a WhatsApp exchange.

---

## Errors in the client's own material, corrected

Worth raising on the call — gently, because finding them is part of the pitch.

| Their material | On the site | Why |
|---|---|---|
| "Geniune" | **Genuine** | Typo on the old site. |
| "Mechinic" | **Mechanic** | Typo on the old site. |
| "VTEC sensor" (catalogue) | **VVT-i oil control valve** | VTEC is a *Honda* system. The part is a Toyota 1.3 VVT-i camshaft timing solenoid. The catalogue is advertising a Toyota part under a Honda trademark. |
| "11Pm-8Pm" | 11 AM – 8 PM, flagged `TODO` | See above. |

The VTEC one is the most useful in a sales conversation: it shows the work was
read rather than copy-pasted, and the product page turns the correction into a
trust signal by explaining the difference to the customer.

---

## What was NOT verified

Being explicit, because the gaps are where a demo gets embarrassing:

- **The Google Business Profile was not independently fetched.** Address,
  coordinates and plus code come from the brief. They should be checked
  against the live listing before launch.
- **No reviews were obtained**, so no testimonials appear. The reviews section
  is three cards that say, in plain language, that they are placeholders
  awaiting real Google reviews. Nothing was written on the client's behalf.
- **No competitor sites were fetched** for this build. The content model comes
  from the client's own brief, which was detailed enough to work from. Before
  the full build, two or three Bilal Ganj and Lahore parts sites are worth
  fetching properly to see what the category expects.
- **Social reach is unknown.** Facebook and TikTok handles were supplied, but
  follower counts and activity were not checked. Worth noting the standing
  caveat: US-indexed search does not reliably surface Pakistani small-business
  social pages, so anything learned about these needs checking inside the apps.
- **Model lists in `data/vehicles.ts` are inference**, not client data — the
  cars common in Lahore in the 2005–2025 window. The client should prune them.

---

## Open questions for the client

1. Which name leads — Rehmat Autos, Faizan Auto Parts, or both? Who is Haris
   Butt and should the name be public?
2. Which email is public?
3. Confirm calling hours.
4. What exactly does the Non-Repair Guarantee cover?
5. Which payment methods beyond cash on delivery?
6. What is the returns / exchange policy?
7. Prune the model lists.
8. Real logo file.
9. Photos — shop front, workshop, engines on stands, team, one per part.
10. Google Business Profile access, for real reviews.
11. Full stock list.
12. Should any prices be published, or does everything stay "ask on WhatsApp"?
13. Domain — `rehmatautos.pk`?
