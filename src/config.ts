/**
 * Single source of truth for every client fact that appears on the site.
 *
 * NAP (name / address / phone) data must be byte-identical in the footer, the Visit
 * section, the meta tags and the JSON-LD. Importing from here is what guarantees that —
 * never retype an address or a phone number in a component.
 *
 * ---------------------------------------------------------------------------------
 * PLACEHOLDERS
 *
 * Facts the client has not confirmed yet are filled with plausible stand-ins so the
 * page reads as finished, and every one of them carries `provisional: true`.
 *
 * That flag is the seam. It does two things, and they are deliberately different:
 *
 *   - On the page, it renders a small "provisional" marker (see Provisional.astro).
 *     A visitor is told the figure is not yet confirmed, which is honest and costs
 *     the design almost nothing.
 *
 *   - In JSON-LD, it omits the property entirely (see lib/schema.ts). Structured
 *     data is not a draft: opening hours published there surface in Google's local
 *     results as "Open now", and a made-up rating is a manual-action risk. Wrong
 *     structured data sends a real person to a closed shop.
 *
 * So: placeholders are allowed to be *seen*. They are not allowed to be *published*
 * as machine-readable fact. Clearing a flag to false is what promotes one to the
 * other, and each has a matching item in QUESTIONS-FOR-CLIENT.md.
 * ---------------------------------------------------------------------------------
 */

/** Canonical origin. TODO: confirm — the client's email is @angelhearttattoostudio.com. */
export const SITE_URL = 'https://angelheartstudio.co.uk';

/**
 * Which hero the site is running.
 *
 *   'flash'  The traditional flash sheet, lit by a cursor-lamp, hearts beating
 *            on a 58bpm pulse. WebGL — see src/lib/heartbeat-hero.ts.
 *   'video'  The rendered loop at public/media/hero.{webm,mp4}.
 *
 * Both are real and both are wired. This is one word, changed in one place,
 * because the two are genuinely interchangeable: the hero box, the scrim, the
 * copy and every child of .hero__content are byte-identical either way, so
 * switching costs no layout shift and no CSS. See src/components/Hero.astro.
 */
export const HERO_MEDIA: 'flash' | 'video' = 'flash';

export const BUSINESS = {
  name: 'Angel Heart Tattoo & Piercing Studio',
  shortName: 'Angel Heart',
  artist: 'Dave',
  yearsExperience: 35,

  /**
   * The nav lockup — the same name as `name`, set on two lines.
   *
   * `name` has to stay one unbroken string: it is what schema.org, Open Graph and the
   * <title> consume, and none of them may carry a line break. The wordmark is the
   * opposite problem — 35 characters will not sit beside five nav links on a laptop,
   * so it breaks. *Where* it breaks is a design decision, not something to infer from
   * the ampersand at runtime. Stated once, here, beside the string it must match.
   */
  wordmark: {
    primary: 'Angel Heart Tattoo',
    secondary: '& Piercing Studio',
  },

  /** Exactly as it should be read aloud and displayed. */
  phoneDisplay: '01709 836009',
  /** E.164 / UK format, for tel: hrefs and schema. */
  phoneHref: '01709836009',

  email: 'dave@angelhearttattoostudio.com',

  address: {
    /** The one-line form. Used verbatim in the footer, Visit section and meta. */
    full: 'First floor, above Coral, 91 Middle Lane, Clifton, Rotherham, S65 2TE',
    street: 'First floor, above Coral, 91 Middle Lane',
    district: 'Clifton',
    locality: 'Rotherham',
    region: 'South Yorkshire',
    /**
     * STILL UNCONFIRMED, but no longer a guess.
     *
     * The brief carried `S65 3DG`, explicitly flagged as inferred. Geocoding the
     * client's own supplied street address ("91 Middle Lane, Clifton, Rotherham")
     * resolves consistently to `91 Middle Ln, Rotherham S65 2TE, UK`, pinned on
     * Middle Lane beside Middle Lane Post Office. Two independent query forms agree.
     *
     * S65 3DG therefore appears to be wrong, and a wrong postcode actively damages
     * local search. S65 2TE is the best available evidence — but Dave must still
     * confirm it before launch. See QUESTIONS-FOR-CLIENT.md #2.
     */
    postcode: 'S65 2TE',
    postcodeVerified: false,
    country: 'GB',
    /**
     * Geocodable form for the map embed. Deliberately omits "First floor, above
     * Coral" — that prefix defeats the geocoder and drops the pin on Rotherham town
     * centre with no marker at all.
     */
    mapQuery: '91 Middle Lane, Clifton, Rotherham',
  },

  /** Client-supplied social proof. Stated as plain copy, NOT as rating schema. */
  proof: {
    recommendationRate: '98%',
    reviewCount: 224,
    socialFollowers: '2.2K',
    /**
     * TODO: unknown which platform hosts the 98% / 224 figures.
     * `aggregateRating` JSON-LD stays omitted until this is confirmed — inventing it is a
     * manual-action risk. See QUESTIONS-FOR-CLIENT.md #8.
     */
    platform: null as string | null,
  },

  priceRange: '££',

  /**
   * PLACEHOLDER — displayed, never published as schema.
   *
   * `label` is what a person reads; `days` is what schema.org needs. They are kept
   * side by side so the two can never drift apart when the real hours arrive.
   */
  openingHours: {
    provisional: true,
    slots: [
      {
        label: 'Tuesday – Friday',
        days: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '10:00',
        closes: '18:00',
      },
      {
        label: 'Saturday',
        days: ['Saturday'],
        opens: '10:00',
        closes: '16:00',
      },
    ] as ReadonlyArray<{
      label: string;
      days: readonly string[];
      opens: string;
      closes: string;
    }>,
    closedLabel: 'Sunday & Monday',
    closedNote: 'Closed',
  },

  /**
   * PLACEHOLDER. The amount, the notice period and whether it is refundable are all
   * guesses at a normal small-studio policy — none of it is from the client.
   */
  deposit: {
    provisional: true,
    amount: '£30',
    largePieceAmount: '£50',
    /** Reads as "give us {noticePeriod} to move an appointment". */
    noticePeriod: 'at least 48 hours',
  },

  /**
   * PLACEHOLDER, and only for piercing.
   *
   * The tattoo minimum of 18 is UK law (Tattooing of Minors Act 1969), so it is
   * stated outright wherever it appears and is not modelled here. Piercing is the
   * opposite: minimum ages, which piercings need a parent present and what ID is
   * accepted are all studio and local-authority policy, so the copy below is a
   * stand-in for whatever Dave actually does.
   */
  piercingAgePolicy: {
    provisional: true,
    copy: '16 and over with photo ID. Under-16s for earlobes only, with a parent or guardian present and a signed consent form. Nipple, navel and surface piercings are 18 and over.',
  },

  /**
   * PLACEHOLDER price list. Indicative "from" figures at the local market rate,
   * not the studio's own. Jewellery included is stated because that is what makes
   * a piercing price comparable at all.
   */
  piercing: {
    provisional: true,
    jewellery:
      'Implant-grade titanium (ASTM F136) as standard, fitted at the time of piercing. Surgical steel and solid 14ct gold available on request.',
    priceNote: 'Prices include the first piece of jewellery.',
    prices: [
      { name: 'Lobe — single', from: '£20' },
      { name: 'Lobes — pair', from: '£30' },
      { name: 'Helix / forward helix', from: '£30' },
      { name: 'Tragus / conch / daith', from: '£35' },
      { name: 'Nostril / septum', from: '£30' },
      { name: 'Eyebrow / lip / labret', from: '£30' },
      { name: 'Navel', from: '£35' },
      { name: 'Surface / microdermal', from: '£45' },
    ] as ReadonlyArray<{ name: string; from: string }>,
  },

  /**
   * PLACEHOLDER handles — these URLs are guesses and will very likely 404.
   *
   * They are rendered in the footer so the layout is complete, and they are kept
   * out of `sameAs` by the provisional flag. `sameAs` pointing at a profile that
   * does not exist tells Google the wrong thing about who this business is, which
   * is worse than telling it nothing.
   */
  social: {
    provisional: true,
    profiles: [
      { label: 'Facebook', url: 'https://www.facebook.com/angelhearttattoostudio' },
      { label: 'Instagram', url: 'https://www.instagram.com/angelhearttattoostudio' },
    ] as ReadonlyArray<{ label: string; url: string }>,
  },

  /**
   * TODO: unverified. Not guessed — the postcode itself is unconfirmed, so coordinates
   * derived from it would compound the error. Omitted from schema until surveyed.
   */
  geo: null as { latitude: number; longitude: number } | null,
} as const;

export const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#piercing', label: 'Piercing' },
  { href: '#dave', label: 'Dave' },
  { href: '#visit', label: 'Visit' },
] as const;
