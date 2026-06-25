/**
 * Watchpost Supportive Housing, LLC - single source of truth.
 *
 * Every company fact the site renders lives here. Pages and components read from
 * this file; they never hardcode company data. Update facts here once and the
 * whole site follows.
 *
 * PENDING handling: some values are not yet established (UEI, CAGE code, public
 * email/phone, headquarters address). They are marked PENDING and must NEVER be
 * rendered literally. Use the helpers below:
 *   - orRequest(value)  -> the value, or "Available upon request" when pending
 *   - isPending(value)  -> guard to hide a row/element entirely when pending
 */

export const PENDING = "PENDING" as const;

/** True when a value is missing/empty or explicitly marked PENDING. */
export function isPending(value: unknown): boolean {
  return value == null || value === "" || value === PENDING;
}

/** Render-safe: returns the value, or a graceful fallback when pending. */
export function orRequest(value?: string | null): string {
  return isPending(value) ? "Available upon request" : (value as string);
}

/** Canonical production URL - keep in sync with `site` in astro.config.mjs. */
export const SITE_URL = "https://www.watchposthousing.com";

export type Certification = {
  label: string;
  /** Honest, human-readable status. Never overstate. */
  status: string;
};

export type NaicsCode = {
  code: string;
  label: string;
  primary?: boolean;
};

export const company = {
  legalName: "Watchpost Supportive Housing, LLC",
  dba: "Watchpost Supportive Housing",
  tagline: "A place to land for those who served.",
  positioning:
    "A veteran-led supportive-housing provider serving veterans across the Atlanta metropolitan area and the State of Georgia.",
  setAsidePositioning: "SDVOSB · WOSB / EDWOSB · 8(a)-eligible",

  yearEstablished: "2026",
  stateOfFormation: "Georgia",
  serviceArea: "State of Georgia; primary focus Atlanta MSA",
  businessSize: "Small business per applicable NAICS size standards",

  // Contact + identifiers. PENDING values render as "Available upon request"
  // (contact fields) or hide their row entirely (federal identifiers).
  email: "contract@watchposthousing.com",
  phone: PENDING as string,
  headquarters: PENDING as string,
  uei: PENDING as string,
  cageCode: PENDING as string,

  url: SITE_URL,

  naics: [
    { code: "624229", label: "Other Community Housing Services", primary: true },
    { code: "531311", label: "Residential Property Managers" },
    { code: "624310", label: "Vocational Rehabilitation Services" },
    { code: "624221", label: "Temporary Shelters" },
    { code: "624190", label: "Other Individual and Family Services" },
    { code: "561110", label: "Office Administrative Services" },
    { code: "541611", label: "Administrative Management Consulting" },
    { code: "531390", label: "Other Real Estate Activities" },
  ] satisfies NaicsCode[],

  // Statuses are stated honestly. Nothing here is presented as awarded/active
  // unless it truly is. Several certifications are in application.
  certifications: [
    {
      label: "Service-Disabled Veteran-Owned Small Business (SDVOSB)",
      status: "Application in process (SBA VetCert)",
    },
    { label: "Women-Owned Small Business (WOSB)", status: "Application in process (SBA)" },
    {
      label: "Economically Disadvantaged WOSB (EDWOSB)",
      status: "Application in process (SBA)",
    },
    { label: "HUBZone", status: "Application in process (pending principal office)" },
    { label: "8(a) Business Development Program", status: "Eligible; Year 2 application planned" },
    { label: "VA Vendor Information Pages (VIP)", status: "Registration in process" },
    { label: "Georgia Disabled Veteran Business Enterprise (DVBE)", status: "Application in process" },
    { label: "Georgia Minority Supplier Development Council (GMSDC)", status: "Application planned" },
    { label: "City of Atlanta MBE / WBE", status: "Application planned" },
    { label: "Fulton County MBE", status: "Application planned" },
  ] satisfies Certification[],

  principal: {
    name: "Della Henry",
    title: "Founder & Chief Executive Officer",
    // Truthful, individual experience only. No fabricated program history.
    summary:
      "Watchpost Supportive Housing was founded by a service-disabled female veteran with more than a decade of hands-on residential property management experience.",
    facts: [
      "Service-Disabled Veteran (100% Permanent and Total)",
      "10+ years residential property management across multi-unit and single-family properties",
      "Active operator of residential rental properties in metropolitan Atlanta",
      "Project Management Professional (PMP), in progress",
      "NAHRO Certified Public Housing Manager (C-PHM), in progress",
      "NCHM Certified Occupancy Specialist (COSP), in progress",
      "Federal Contracting Certificate, Georgia SBDC, in progress",
    ],
  },

  // Atlanta-metro relationships the firm is positioned to work with. Listed as
  // regional familiarity / target partners, not as signed agreements.
  regionalPartners: [
    "Atlanta Housing Authority",
    "Marietta Housing Authority",
    "Fulton County",
    "DeKalb County",
    "Douglas County",
    "Atlanta VA Healthcare System",
  ],
} as const;

/**
 * Optional dedicated contact-form backend endpoint (its own isolated account).
 * Currently unset - the contact form uses a mailto: action. When you create a
 * WSH-only Web3Forms / Formspree endpoint, set PUBLIC_FORM_ENDPOINT in the env
 * (or paste it here) and ContactForm will POST to it instead of mailto.
 */
export const FORM_ENDPOINT: string = import.meta.env.PUBLIC_FORM_ENDPOINT ?? "";

/** Primary navigation - drives the header and (implicitly) the page set. */
export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Programs & Services" },
  { href: "/differentiators", label: "Differentiators" },
  { href: "/about", label: "About" },
  { href: "/corporate-data", label: "Corporate Data" },
  { href: "/contact", label: "Partner Inquiry" },
] as const;

/** Per-route SEO metadata, co-located so every title/description is auditable here. */
export const seo: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Watchpost Supportive Housing | Veteran-Led Supportive Housing in Georgia",
    description:
      "Watchpost Supportive Housing is a veteran-led provider of supportive housing services for veterans across the Atlanta metro area and the State of Georgia: HUD-VASH, GPD, and SSVF.",
  },
  "/services": {
    title: "Programs & Services | Watchpost Supportive Housing",
    description:
      "HUD-VASH voucher property management, Grant and Per Diem transitional housing, SSVF rapid re-housing, trauma-informed case management, and Section 8 HCV administration for veterans in Georgia.",
  },
  "/differentiators": {
    title: "Differentiators | Watchpost Supportive Housing",
    description:
      "Veteran-led and veteran-delivered, with a residential property management foundation, Atlanta-metro PHA and VA familiarity, and a trauma-informed care framework.",
  },
  "/about": {
    title: "About & Principal | Watchpost Supportive Housing",
    description:
      "Watchpost Supportive Housing is a new Georgia entity founded by a service-disabled veteran with 10+ years of residential property management experience.",
  },
  "/corporate-data": {
    title: "Corporate Data | Watchpost Supportive Housing",
    description:
      "Corporate data for Watchpost Supportive Housing, LLC: legal name, Georgia formation, NAICS codes, small-business status, and certification standing.",
  },
  "/contact": {
    title: "Partner Inquiry | Watchpost Supportive Housing",
    description:
      "Connect with Watchpost Supportive Housing about veteran supportive-housing partnerships across the Atlanta metro area and the State of Georgia.",
  },
  "/thank-you": {
    title: "Thank You | Watchpost Supportive Housing",
    description: "Your message to Watchpost Supportive Housing has been started.",
  },
};

/**
 * Core programs / service lines. Descriptions are honest: they describe the
 * program model and the firm's role, never claimed contract volume or counts.
 */
export const programs = [
  {
    slug: "hud-vash",
    name: "HUD-VASH Voucher Property Management",
    summary:
      "Property management and tenancy support for VA-referred veterans using HUD-VASH vouchers.",
    body: "We manage HQS-compliant rental housing for veterans referred through the HUD-VA Supportive Housing program, coordinating voucher administration, inspections, and day-to-day tenant support alongside VA case management.",
    imageAlt:
      "A property manager handing apartment keys to a smiling veteran at the door of a clean, well-kept home",
  },
  {
    slug: "gpd",
    name: "Grant and Per Diem (GPD) Transitional Housing",
    summary:
      "Transitional housing for veterans experiencing or at risk of homelessness, under the VA's Grant and Per Diem model.",
    body: "We are positioned to operate transitional housing reimbursed through the VA's published Grant and Per Diem per-diem model, with bridge, low-demand, and clinical-treatment program designs available to meet veterans where they are.",
    imageAlt:
      "A clean, warm transitional housing room with tidy beds, a couch, and a small kitchenette in soft daylight",
  },
  {
    slug: "ssvf",
    name: "Supportive Services for Veteran Families (SSVF)",
    summary:
      "Rapid re-housing and homelessness prevention for very low-income veterans and their families.",
    body: "Through the SSVF framework, we support rapid re-housing and prevention services, including housing search, stabilization, and connection to benefits, for veteran households at risk of losing or unable to secure stable housing.",
    imageAlt:
      "A veteran father and his young daughter carrying a moving box into the bright, sunlit living room of a new home",
  },
  {
    slug: "case-management",
    name: "Veteran Case Management & Service Coordination",
    summary:
      "Trauma-informed care coordination, benefits navigation, and behavioral-health linkage.",
    body: "Our service coordination is grounded in trauma-informed care: benefits navigation, employment referral, and behavioral-health linkage delivered by people who understand military service from the inside.",
    imageAlt:
      "A case manager listening attentively to a veteran during a calm one-on-one conversation in a comfortable room",
  },
  {
    slug: "property-management",
    name: "Property Management for Veteran-Designated Housing",
    summary:
      "Site management, maintenance coordination, and lease compliance for veteran-focused properties.",
    body: "We bring a decade-plus residential operations foundation to veteran-designated housing, covering site management, maintenance coordination, lease compliance, and tenant relations.",
    imageAlt:
      "A housing specialist and a veteran reviewing housing paperwork together at a table in natural light",
  },
  {
    slug: "section-8-hcv",
    name: "Section 8 Housing Choice Voucher Administration",
    summary:
      "Tenant eligibility, rent reasonableness, and HQS inspection coordination across metro Atlanta PHAs.",
    body: "We support Housing Choice Voucher operations, including tenant eligibility determinations, rent reasonableness analysis, and HQS inspection coordination, in partnership with public housing authorities across metropolitan Atlanta.",
    imageAlt:
      "A housing specialist with a tablet talking with a resident during a friendly walkthrough of a well-kept home",
  },
] as const;

/** Differentiators - what sets the firm apart, stated as positioning and fact. */
export const differentiators = [
  {
    title: "Triple-Stacked Federal Set-Aside Eligibility",
    body: "SDVOSB, WOSB / EDWOSB, and 8(a) eligibility position Watchpost across three federal set-aside categories: distinct but overlapping contract pools. (Certifications are in application; see Corporate Data for current status.)",
  },
  {
    title: "Veteran-Led, Veteran-Delivered",
    body: "Lived experience as a service-disabled veteran shapes how programs are designed and delivered. Veterans serving veterans builds trust and engagement that civilian-only providers rarely match.",
  },
  {
    title: "Residential Operations Foundation",
    body: "More than ten years of hands-on residential property management gives Watchpost operational depth that veterans-services-only providers often lack.",
  },
  {
    title: "Atlanta Metro Regional Familiarity",
    body: "Working familiarity with the Atlanta Housing Authority, Marietta, Fulton, DeKalb, and Douglas County housing authorities, the Atlanta VA Healthcare System, and the regional VSO ecosystem.",
  },
] as const;
