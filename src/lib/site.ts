/**
 * Site-wide contact and identity settings.
 *
 * Derek: paste the CallRail tracking number into `phoneDisplay` and `phoneTel`
 * as soon as wintergardenpaverinstallation.com is connected. Leave both blank
 * to hide click-to-call and send visitors to the estimate form instead.
 *
 * Example once CallRail is ready:
 *   phoneDisplay: "(407) 555-0199",
 *   phoneTel: "+14075550199",
 *
 * Optional public inbox:
 *   email: "estimates@wintergardenpaverinstallation.com",
 *
 * Lead forwarding: set LEAD_WEBHOOK_URL on the published app (Apps > App Secrets).
 * When the webhook routine requires a bearer token, also set LEAD_WEBHOOK_SECRET.
 * Do not hardcode a webhook URL or secret here.
 */
export const siteConfig = {
  name: "Winter Garden Paver Installation",
  shortName: "Winter Garden Pavers",
  domain: "wintergardenpaverinstallation.com",
  url: "https://wintergardenpaverinstallation.com",
  tagline: "Free on-site paver estimates for West Orange County homeowners",
  phoneDisplay: "",
  phoneTel: "",
  email: "",
  locale: "en_US",
  region: "West Orange County, Florida",
} as const;

export const serviceAreas = [
  {
    slug: "winter-garden",
    name: "Winter Garden",
    zips: ["34787", "34777", "34778"],
  },
  {
    slug: "oakland",
    name: "Oakland",
    zips: ["34760", "34787"],
  },
  {
    slug: "horizon-west",
    name: "Horizon West",
    zips: ["34787"],
  },
  {
    slug: "windermere",
    name: "Windermere & Ocoee",
    zips: ["34786", "34761"],
  },
] as const;

export const navLinks = [
  { href: "/services/driveway-pavers", label: "Driveways" },
  { href: "/services/pool-deck-pavers", label: "Pool Decks" },
  { href: "/services/patio-lanai-pavers", label: "Patios & Lanais" },
  { href: "/services/paver-sealing-repair", label: "Sealing & Repair" },
  { href: "/pricing", label: "Pricing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "Service Area" },
  { href: "/contact", label: "Contact" },
] as const;

export function hasPhone(): boolean {
  return siteConfig.phoneDisplay.trim() !== "" && siteConfig.phoneTel.trim() !== "";
}

export function hasEmail(): boolean {
  return siteConfig.email.trim() !== "";
}

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalized === "/" ? "" : normalized}`;
}
