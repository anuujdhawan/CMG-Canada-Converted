/**
 * Central site/brand configuration.
 *
 * These values are public website content, so they belong in source control
 * rather than in environment variables. Keep actual credentials in .env only.
 */

const brandName = "Commonwealth Migration Group";
const supportEmail = "info@commonwealthmigration.ca";
const phone = "+1 942 991 3999";
const phoneDigits = phone.replace(/[^\d]/g, "");
const shareImageVersion = "maple-doorway-v3";

export const site = {
  // ---- Identity -------------------------------------------------------
  name: brandName,
  displayName: "Commonwealth Migration Group",
  tradingName: "Commonwealth Migration",
  shortName: "CMG",
  tagline: "Canadian Immigration Guidance from a Licensed RCIC",
  description:
    "Commonwealth Migration Group is a Canadian immigration firm based in Brampton, Ontario. Pankaj Khanna, a licensed RCIC, advises clients on Express Entry, provincial nominations, work and study permits, Super Visa applications, family sponsorship, and refusal responses. Online consultations are available across Canada and worldwide.",

  // ---- Contact -------------------------------------------------------
  url: "https://commonwealthmigration.ca",
  email: supportEmail,
  emailHref: `mailto:${supportEmail}`,
  phone,
  phoneHref: `tel:${phone.trim().startsWith("+") ? "+" : ""}${phoneDigits}`,
  address: {
    line1: "2250 Bovaird Dr E, Unit 615",
    city: "Brampton",
    region: "ON",
    postal: "L6R 0W3",
    country: "Canada 🇨🇦",
    full: "2250 Bovaird Dr E, Unit 615, Brampton, ON L6R 0W3",
    coordinates: { latitude: 43.7508147, longitude: -79.7393151 },
    mapsUrl: "https://www.google.com/maps/place/Commonwealth+Migration+Group+Brampton,+Canada/@43.7508147,-79.7393151,17z/data=!3m1!4b1!4m6!3m5!1s0x882b3d9a6c4122cb:0x2c2dca427aeb83e1!8m2!3d43.7508147!4d-79.7393151!16s%2Fg%2F11nvkrfkzy?hl=en&entry=ttu&g_ep=EgoyMDI2MTAwNi4wIKXMDSoASAFQAw%3D%3D",
  },
  sisterConcern: {
    name: "Commonwealth Migration Group",
    shortName: "CMG",
    address: "307 Business Atrium Building, Oud Metha, Dubai , UAE 🇦🇪",
    href: "https://www.cwmigrationgroup.com/",
    mapsUrl: "https://www.google.com/maps/place/Commonwealth+Migration+Group/@25.244279,55.3094955,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f43202eff61c7:0x597a52926876d279!8m2!3d25.244279!4d55.3120704!16s%2Fg%2F11nvjs_vq7?entry=ttu&g_ep=EgoyMDI2MTAwNi4wIKXMDSoASAFQAw%3D%3D",
  },
  hours: "Monday–Saturday: 9:30 a.m.–6:30 p.m.; Sunday: closed.",
  timezone: "Eastern Time (ET)",

  // ---- Regulated representative --------------------------------------
  // Single source of truth for the licensed RCIC behind this practice.
  // The licence number, the CICC profile URL and the displayed name are all
  // derived from here — do not hardcode "R711256" or the consultant's name in
  // a component, because a stale copy of a licence number on a regulated site
  // is a compliance problem, not just a typo.
  //
  // `profileUrl` is the individual licensee record on the CICC public register.
  // Verified 2026-10-28: Pankaj Khanna · College ID R711256 · Type RCIC ·
  // "Eligible to Provide Service" · no revocations, suspensions, restrictions,
  // current proceedings or past decisions.
  //
  // The CICC site appends a per-session token (…&b9100e1006f6=2#b9100e1006f6)
  // to its profile URLs. That token is session-scoped, so the canonical
  // `?ID=14725` form is used instead — it resolves correctly without it.
  rcic: {
    number: "R711256",
    regulator: "College of Immigration and Citizenship Consultants (CICC)",
    regulatorUrl: "https://college-ic.ca/",
    registerUrl: "https://register.college-ic.ca/Public-Register-EN/Public-Register-EN/Default.aspx",
    profileUrl: "https://register.college-ic.ca/Public-Register-EN/Licensee/Profile.aspx?ID=14725",
    consultant: {
      name: "Pankaj Khanna",
      // Used where the credential belongs in the visible label, e.g. "Pankaj Khanna, RCIC".
      nameWithCredential: "Pankaj Khanna, RCIC",
      licence: "R711256",
      role: "Regulated Canadian Immigration Consultant",
      // Taken verbatim from the CICC public register entry.
      status: "Eligible to Provide Service",
    },
  },

  // ---- Third-party directory listings --------------------------------
  // Keep directory profiles separate from the CICC public-register record.
  // Add future directory profiles here; the homepage section renders this list.
  listings: [
    {
      id: "licensed-immigration",
      name: "LicensedImmigration.ca",
      category: "Independent immigration directory",
      detail: "Our Brampton business profile",
      href: "https://licensedimmigration.ca/listing/commonwealth-migration-group-brampton/",
      image: "/images/listings/licensedimmigration.png",
      imagePosition: "center",
    },
    {
      id: "best-rated-company",
      name: "Best Rated Company",
      category: "Business directory profile",
      detail: "Our profile on BestRated.company",
      href: "https://bestrated.company/ca/immigration-consultants/online/#co-commonwealth-migration-group",
      image: "/images/listings/best-rated-company.png",
      // This supplied artwork carries an old .co.uk footer. Keep the brand
      // mark and tagline visible while cropping that footer from the card.
      imagePosition: "top",
    },
  ],

  // ---- Assets ---------------------------------------------------------
  logos: {
    large: "/images/cmg-brand-red-transparent.png",
    white: "/images/cmg-brand-white-transparent.png",
    footer: "/images/cmg-brand-red-transparent.png",
    brandMark: "/images/cmg-brand-mark-red.png",
    brandLight: "/images/cmg-brand-red-transparent.png",
    brandDark: "/images/cmg-brand-white-transparent.png",
    brandMarkOnly: "/images/cmg-brand-mark-red.png",
    brandMarkOnlyDark: "/images/cmg-brand-mark-dark.png",
    // Next's app-file conventions emit the stable /favicon.ico URL and the
    // 192px /icon.png variant from the same maple-door source artwork.
    favicon: "/favicon.ico",
    og: "/images/maple-door-watermark.png",
  },

  // ---- Social ---------------------------------------------------------
  social: {
    facebook: "https://www.facebook.com/people/Commonwealth-Migration-Canada/61593464346589/",
    instagram: "https://www.instagram.com/cmg_canada/",
    linkedin: "https://www.linkedin.com/company/commonwealthmigrationgroup/",
    tiktok: "https://www.tiktok.com/@cmg_canada",
    youtube: "https://www.youtube.com/@Commonwealthmigration",
  },

  successVideos: [],

  // ---- Default metadata (used by lib/seo.js) --------------------------
  meta: {
    shareImageVersion,
    titleTemplate: `%s | ${brandName}`,
    defaultTitle: "Licensed Immigration Consultant in Brampton, Ontario",
    defaultDescription:
      "Pankaj Khanna, a licensed RCIC in Brampton, advises on Express Entry, PNP, permits, Super Visas, sponsorship and refusals. Online consultations are available worldwide.",
    keywords: [
      "Canadian immigration",
      "immigration consultants in Brampton",
      "Canada immigration consultant Brampton",
      "licensed RCIC Brampton",
      "Express Entry",
      "immigration consultants",
      "study permit",
      "work permit",
      "PNP",
      "LMIA",
      "licensed RCIC",
    ],
    // The homepage share image is generated at request time. It includes the
    // current maple-doorway mark, so share crawlers never receive a stale
    // screenshot with the retired logo baked into it.
    ogImage: `/api/og?path=%2F&brand=${shareImageVersion}`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: "image/png",
    ogImageAlt: "Commonwealth Migration Group homepage preview with its maple leaf doorway mark",
    locale: "en_CA",
  },

  // ---- CTA strategy (centralized labels/links) ------------------------
  ctas: {
    primary: { label: "Book a Consultation", href: "/contact/book-immigration-consultation-canada" },
    urgent: { label: "Book an Urgent Consultation", href: "/assessment/free-canada-immigration-assessment" },
    assessment: { label: "Free Assessment", href: "/assessment/free-canada-immigration-assessment" },
    payment: { label: "Make a Payment", href: "/contact/pay-immigration-consultation-canada" },
    tools: { label: "Free Tools", href: "/tools/canada-immigration-calculators" },
  },

  // ---- Legal / compliance links --------------------------------------
  legal: {
    privacy: { label: "Privacy Policy", href: "/legal/privacy-policy" },
    terms: { label: "Terms of Use", href: "/legal/terms-of-service" },
    disclaimer: { label: "Disclaimer", href: "/legal/canada-immigration-disclaimer" },
    refund: { label: "Refund Policy", href: "/legal/refund-policy" },
  },

  disclaimer:
    "Content on this site is general information only and does not constitute legal advice or a guarantee of visa or permanent-residence approval. Outcomes depend on individual circumstances and current Immigration, Refugees and Citizenship Canada (IRCC) requirements.",
};

/** Plain-text support email (no mailto formatting). */
export { supportEmail };

export default site;
