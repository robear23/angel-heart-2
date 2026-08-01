# Questions for Dave — needed before launch

Everything below is genuinely unknown or unconfirmed. The site is built and works without
these answers.

## ⚠️ Read this first: the site currently contains placeholder facts

To make the site read as finished for review, the gaps below have been **filled with
plausible stand-in values** — opening hours, deposit amounts, piercing prices, ages,
jewellery, retention periods and three sample reviews.

**None of it came from the client. All of it is invented and must be replaced or
confirmed before launch.**

Two safeguards are in place:

1. **Every placeholder is visible on the page.** Each one carries a small
   "Provisional — …" marker in mono type. Search the repo for `Provisional` or
   `data-placeholder` to find every instance.
2. **No placeholder reaches the search-engine schema.** Anything flagged
   `provisional: true` in `src/config.ts` is dropped from the JSON-LD by
   `src/lib/schema.ts`. This matters more than it sounds: opening hours in structured
   data become "Open now · Closes 6pm" in Google's local panel, and placeholder hours
   there would send real people to a locked door. Same reasoning keeps
   `aggregateRating` out until #4 is answered.

### Placeholder inventory

| What | Current placeholder value | Lives in |
|---|---|---|
| Opening hours | Tue–Fri 10:00–18:00, Sat 10:00–16:00, closed Sun & Mon | `config.ts` → `BUSINESS.openingHours` |
| Deposit | £30, £50 full day, 48 hours' notice to move | `config.ts` → `BUSINESS.deposit` |
| Piercing prices | £20–£45 "from" prices, jewellery included | `config.ts` → `BUSINESS.piercing.prices` |
| Jewellery | Implant-grade titanium ASTM F136 as standard | `config.ts` → `BUSINESS.piercing.jewellery` |
| Piercing ages | 16+ with ID; under-16 lobes with a guardian; 18+ for body | `config.ts` → `BUSINESS.piercingAgePolicy` |
| Social URLs | Guessed Facebook and Instagram handles — **these will probably 404** | `config.ts` → `BUSINESS.social` |
| Reviews | Three sample quotes, attributed to nobody | `components/Reviews.astro` |
| Piercing healing times | 6–8 weeks lobe, 6–12 months cartilage, etc. | `pages/aftercare.astro` |
| Data retention | 12 months for enquiries, 7 years for client records | `pages/privacy.astro` |

**Deliberately still empty**, because a wrong value there does active damage rather than
just being wrong: `aggregateRating`, `openingHoursSpecification` and `sameAs` in the
JSON-LD, and `geo` coordinates.

No fake reviewer names have been invented. The sample quotes say "sample review" where a
person's name would go.

Ordered below by how much damage the gap does.

---

## 🔴 Blocking — fix before the site goes live

### 1. Postcode — the brief's guess appears to be wrong

The brief carried **`S65 3DG`**, explicitly flagged as inferred rather than confirmed.

Geocoding the street address you supplied — *91 Middle Lane, Clifton, Rotherham* — resolves
consistently to:

> **91 Middle Ln, Rotherham S65 2TE, UK**

The map pin lands on Middle Lane, next to Middle Lane Post Office, beside Clifton Park. Two
independent query forms agree.

**The site currently uses `S65 2TE`**, because shipping a postcode that looks wrong is worse
than shipping the best-evidenced one. It is still marked provisional on the Visit section and in
`src/config.ts`.

**Please just confirm the postcode from a utility bill or the studio's own paperwork.** It
appears in the address block, the footer, and the `LocalBusiness` schema that Google reads.

*Where it lives:* `src/config.ts` → `BUSINESS.address.postcode`

---

### 2. Which domain is canonical?

The brief gives two:

| | |
|---|---|
| Website | `angelheartstudio.co.uk` |
| Email | `dave@angelhearttattoo**studio**.com` |

These are different domains. The site currently sets `angelheartstudio.co.uk` as canonical
and in every Open Graph tag.

If that is wrong, every canonical URL, the sitemap and the social preview links point at the
wrong place — and search engines will treat the real site as a duplicate.

**Which domain will the site actually live on?**

*Where it lives:* `src/config.ts` → `SITE_URL`

---

### 3. Opening hours

Not known at all. **The Visit section currently shows invented hours** — Tue–Fri
10:00–18:00, Sat 10:00–16:00, closed Sunday and Monday — under a "provisional" marker.
They are a plausible small-studio pattern and nothing more.

Also needed for `openingHoursSpecification` in the schema — **this is what makes Google show
"Open now / Closes 6pm" in local results.** Its absence is a real, measurable loss of
visibility.

Please give days and times, including any half-days and days you're closed.

*Where it lives:* `src/config.ts` → `BUSINESS.openingHours`

---

## 🟠 Important — the site is weaker without these

### 4. Where do the 98% and 224 reviews live?

Facebook? Google? Somewhere else?

This decides whether `aggregateRating` schema is legitimate. It is **deliberately omitted**
right now — fabricated review schema is a manual-action risk with Google and it is
dishonest. The 98% / 224 figures are still stated as plain copy on the Reviews section,
which is fine.

Give a link to the platform and the rating can be added properly, and the review stars may
appear in search results.

### 5. Real review text

The Reviews section shows **three sample quotes**, written to fill the layout. Each one is
captioned "sample review" where a name would normally go — **no reviewer has been invented
and no quote is attributed to a real person.**

Please send three or four real reviews you're happy to quote, ideally with a first name and
the platform they came from.

### 6. Social profile URLs

You have 2.2K followers — on which platform(s)? Full URLs needed for the `sameAs` schema,
which is how Google links the website to the social accounts.

**The footer currently links to guessed handles** —
`facebook.com/angelhearttattoostudio` and `instagram.com/angelhearttattoostudio`. These
were never supplied and will very likely 404. They are kept out of the `sameAs` schema for
that reason. Please send the real URLs or say to remove the links.

### 7. Deposit amount and policy

**The site currently states £30, £50 for a full-day sitting, and 48 hours' notice to
move an appointment.** All three are invented.

Needed: the real amount (or percentage), when it's taken, and what happens if someone
cancels or reschedules.

*Appears in:* the "How it works" section and the deposit FAQ, both marked provisional.

### 8. Aftercare — your actual instructions

`/aftercare` is built and structured, but the guidance in it is **general and marked as a
placeholder** — including a table of piercing healing times and a downsizing schedule that
were written to fill the page, not supplied by you.

This matters more than the other gaps: aftercare is health advice, and publishing generic
internet advice under the studio's name would read as *your* instructions when it isn't
what you actually tell people. Bad aftercare causes real infections. It is the one
placeholder on the site whose warning is deliberately loud rather than discreet.

Please send what you actually say to clients — for tattoos and for piercings — and it will
replace the placeholder wholesale.

### 9. Minimum ages and ID policy

**Tattoos are stated as 18+** — that is UK law (Tattooing of Minors Act 1969), so it's safe
to publish and is already on the site.

**Piercings currently show an invented policy**: 16+ with photo ID, under-16 earlobes with
a guardian present and a signed consent form, 18+ for nipple, navel and surface work.
Minimum ages, which piercings need a parent present, what consent form is used and what ID
is accepted all vary by studio and local authority. Please confirm or correct.

---

## 🟡 Would improve the site

### 10. Piercing prices and jewellery

**The Piercing section now shows a full price list and a jewellery policy. Every figure in
it is invented** — £20 for a single lobe up to £45 for surface and microdermal work, with
implant-grade titanium (ASTM F136) stated as standard.

- Rough price list, or at least starting prices
- What jewellery is actually stocked — implant-grade titanium? surgical steel? gold?
- What's fitted at the time of piercing, and the downsizing process

Jewellery quality is a genuine differentiator when the answer is good, and nobody else
locally puts it on their site.

### 11. Is it definitely only Dave?

The whole site says *"one pair of hands"* and *"nothing gets handed to an apprentice"*. That
is a strong, distinctive claim — and it will be wrong and embarrassing if there is a second
artist or an apprentice.

**Please confirm before launch.**

### 12. Photography

There is no photography yet. Every image slot on the site is a marked placeholder at the
correct aspect ratio, so real photos drop in without any layout change.

**The full shot list is in [`IMAGE-MANIFEST.md`](IMAGE-MANIFEST.md).** The gallery
placeholders must be replaced with photographs of Dave's real work — AI-generated tattoos
will not be used, because presenting them as a portfolio misrepresents his skill to people
choosing who will permanently mark their body.

### 13. Netlify form notification

Once deployed, an email notification needs configuring in the Netlify dashboard so booking
enquiries reach `dave@angelhearttattoostudio.com`. This is a two-minute settings change, not
a code change — see the README.

### 14. Privacy notice sign-off

`/privacy` is written and covers what the booking form actually collects and where it goes.

**The retention periods on it are placeholders** — 12 months for enquiries that don't turn
into a booking, 7 years for client records and consent forms. Seven years is the usual
insurer/registration figure, but it has not been checked against yours.

Still needed:

- Registered data-controller name and address
- ICO registration number, if applicable
- Confirmation of how long client records and in-studio consent forms are actually kept

---

## Answered / decided

| | |
|---|---|
| Hero video | Deliberately deferred. The socket is built — see README. |
| Rating schema | Omitted until #4 is answered. |
| `geo` coordinates | Omitted — would compound the postcode uncertainty in #1. |
| Cool-grey `--info` token | Dropped. See the note in `src/styles/tokens.css`. |
