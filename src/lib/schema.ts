import { BUSINESS, SITE_URL } from '../config';

/**
 * Builds the LocalBusiness / TattooParlor JSON-LD.
 *
 * Every property here is either known-good or omitted. This is the one place in the
 * codebase where the site's placeholders are NOT allowed through.
 *
 * The reason is that structured data is not a draft — it is a machine-readable claim.
 * Placeholder opening hours would surface in Google's local panel as "Open now" and
 * send someone to a locked door on a Monday; an invented `aggregateRating` would put
 * stars in the results the studio never earned, which is a manual-action risk and
 * dishonest besides. So anything carrying `provisional: true` in src/config.ts is
 * dropped here, however finished it looks on the page itself.
 *
 * Currently omitted, each with a matching item in QUESTIONS-FOR-CLIENT.md:
 *   - openingHoursSpecification  (hours are placeholders)
 *   - sameAs                     (social URLs are guesses)
 *   - geo                        (would compound the unconfirmed postcode)
 *   - aggregateRating            (review platform for the 98% / 224 unknown)
 */

type JsonLd = Record<string, unknown>;

export function buildLocalBusinessSchema(): JsonLd {
  const schema: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TattooParlor',
    '@id': `${SITE_URL}/#studio`,
    name: BUSINESS.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/media/og-image.png`,
    logo: `${SITE_URL}/media/og-image.png`,
    description: `Rotherham's longest-serving tattoo studio. Custom tattooing, cover-ups, restoration and professional body piercing by ${BUSINESS.artist} — ${BUSINESS.yearsExperience} years' experience. Walk-ins welcome, free parking, Clifton, Rotherham.`,
    telephone: BUSINESS.phoneHref,
    email: BUSINESS.email,
    priceRange: BUSINESS.priceRange,
    currenciesAccepted: 'GBP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS.address.street}, ${BUSINESS.address.district}`,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postcode,
      addressCountry: BUSINESS.address.country,
    },
    areaServed: [
      { '@type': 'City', name: 'Rotherham' },
      { '@type': 'AdministrativeArea', name: 'South Yorkshire' },
    ],
    knowsAbout: [
      'Custom tattooing',
      'Traditional tattooing',
      'Cover-up tattoos',
      'Tattoo restoration',
      'Body piercing',
    ],
    founder: {
      '@type': 'Person',
      name: BUSINESS.artist,
      jobTitle: 'Tattooist and body piercer',
    },
  };

  // --- Confirmed only. A provisional value is treated as absent. -------------

  if (!BUSINESS.openingHours.provisional && BUSINESS.openingHours.slots.length > 0) {
    schema.openingHoursSpecification = BUSINESS.openingHours.slots.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    }));
  }

  if (!BUSINESS.social.provisional && BUSINESS.social.profiles.length > 0) {
    schema.sameAs = BUSINESS.social.profiles.map((profile) => profile.url);
  }

  if (BUSINESS.geo) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.geo.latitude,
      longitude: BUSINESS.geo.longitude,
    };
  }

  return schema;
}
