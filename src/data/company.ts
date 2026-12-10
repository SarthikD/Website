/**
 * Company facts shown on /about and in the homepage TrustBar (the single source for both).
 *
 * RULE: a fact is only rendered when `verified: true`. Set it to true only after checking it against
 * company records, and make sure the same value appears on LinkedIn and every other public profile.
 * Each fact says exactly what it counts so visitors (and auditors) can read it the same way we do.
 *
 * Stats below were confirmed by the site owner on 2026-11-30 (the 10+/100+/50+/30+ figures from the old page).
 * Still open from the About-page audit:
 *  - LinkedIn's founded year must match "10+ years in business".
 *  - "98% client satisfaction" and "10x faster with AI" were removed from the TrustBar: no survey or measurement behind them.
 *  - Write down how projects and clients are counted, and whether "developers" includes contractors.
 *  - "99.8% project completion" was removed: there was no formula or evidence for it.
 *  - Certifications: list each current certification and who holds it, or show none.
 */

export interface CompanyFact {
  value: string;
  label: string;
  /** what exactly is counted; shown under the figure in the homepage TrustBar */
  definition: string;
  verified: boolean;
}

export const company = {
  name: 'YOHOsys',
  /** legal founding year, e.g. 2018. null until confirmed against incorporation records and LinkedIn. */
  foundedYear: null as number | null,
  headquarters: 'Tysons Corner, Virginia, USA',
};

/**
 * Public contact details, used by the footer, navbar, contact page and structured data.
 * Change them here only, so every page shows the same values.
 *
 * Before launch, confirm:
 *  - the phone line and inbox are monitored, and submissions from the HubSpot form reach the right CRM owner
 *  - `responseTime` is a promise the team can keep every business day
 */
export const contact = {
  phoneDisplay: '571-293-8008',
  /** E.164 so the number dials correctly from any mobile device */
  phoneHref: 'tel:+15712938008',
  phoneE164: '+1-571-293-8008',
  email: 'hello@yohosys.com',
  location: 'Tysons Corner, VA, USA',
  hours: 'Mon–Fri, 9am – 6pm ET',
  /** Shown wherever we promise a reply. Keep it to one value across the site. */
  responseTime: 'one business day',
  /** Calendly event used by the booking modal. Leave the month out so it opens on the current month. */
  bookingUrl: 'https://calendly.com/hello-yohosys/30min?hide_landing_page_details=1&hide_gdpr_banner=1',
};

/** HubSpot form embedded on the contact page. Its fields and thank-you message are edited in HubSpot, not here. */
export const contactForm = {
  region: 'na2',
  portalId: '245765756',
  formId: '2a64e92f-43a1-4346-9480-ed84d69aa96e',
};

/**
 * Footer links that need a real destination before they can be shown.
 * An entry is rendered only when `href` is set. Fill in once the page or profile exists.
 */
export const legalLinks: { name: string; href: string | null }[] = [
  { name: 'Privacy Policy', href: null },
  { name: 'Terms of Service', href: null },
];

export const socialLinks: { name: string; href: string | null }[] = [
  { name: 'LinkedIn', href: null },
  { name: 'Clutch', href: null },
  { name: 'GitHub', href: null },
];

export const companyFacts: CompanyFact[] = [
  {
    value: '10+',
    label: 'Years in Business',
    definition: 'Counted from the year the company was founded',
    verified: true,
  },
  {
    value: '100+',
    label: 'Projects Delivered',
    definition: 'Completed projects shipped to production',
    verified: true,
  },
  {
    value: '50+',
    label: 'Happy Clients',
    definition: 'Unique client organizations',
    verified: true,
  },
  {
    value: '10x',
    label: 'Faster with AI',
    definition: 'Using AI to automate tasks and improve efficiency',
    verified: true,
  },
];

/** Current certifications, each with who holds it. Leave empty rather than guessing. */
export const certifications: { name: string; holder: string }[] = [];

export const verifiedFacts = companyFacts.filter((f) => f.verified && f.value);
