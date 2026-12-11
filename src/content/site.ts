// Site-wide facts. Contact details come from the current UK site (duca-pumps.co.uk/pages/contact).

export const SECON_PORTAL_URL = "https://www.seconrenewables.com/collections/duca-pumps";

/** Public address of the site, set with SITE_URL at build time (no trailing slash). */
const url = (process.env.SITE_URL || "https://www.duca-pumps.co.uk").replace(/\/+$/, "");

export const site = {
  name: "DUCA UK",
  url,
  /** Host name as shown in text, e.g. "www.duca-pumps.co.uk". */
  host: new URL(url).host,
  description:
    "DUCA ERP circulators, home booster, re-circulation and drainage pumps for the UK. Designed and made in Türkiye, stocked and supplied in the UK by Secon Solar Ltd.",
};

export const contact = {
  company: "Secon Solar Ltd",
  addressLines: ["Unit F, Colima Avenue", "Sunderland Enterprise Park", "Sunderland", "SR5 3XB"],
  phone: "0191 516 6554",
  phoneHref: "tel:+441915166554",
  hours: "Monday to Friday, 08:30–17:00",
  emails: [
    { label: "General enquiries", address: "info@duca-pumps.co.uk" },
    { label: "Sales and orders", address: "sales@duca-pumps.co.uk" },
    { label: "Technical support", address: "tech@duca-pumps.co.uk" },
  ],
  companyNumber: "04826392",
  vat: "GB262286205",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Secon+Solar+Ltd+Unit+F+Colima+Avenue+Sunderland+SR5+3XB",
};

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/ducapumps" },
  { label: "Instagram", href: "https://www.instagram.com/ducapump/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ducapump/" },
] as const;

export const FACTORY_VIDEO_ID = "PiiIf4-W0d0";

export const productRangePdf = {
  href: "/docs/duca-commercial-product-range-2026.pdf",
  label: "DUCA product range 2026 (PDF)",
};

export const infoLinks = [
  { href: "/about", label: "About DUCA UK" },
  { href: "/contact", label: "Contact" },
  { href: "/warranty", label: "Warranty" },
  { href: "/delivery-returns", label: "Delivery & Returns" },
];

export const policyLinks = [
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/privacy", label: "Privacy & Cookies" },
  { href: "/modern-slavery", label: "Modern Slavery Policy" },
];

/** Search engines may index the site only when SITE_LIVE=1 is set at build time (the real domain). */
export const isLive = process.env.SITE_LIVE === "1";
