export const SITE_NAME = "Trinova Creatives";
export const TAGLINE = "Consistent Content. Stronger Presence.";
export const SITE_DESCRIPTION =
  "We help realtors and real estate teams grow their presence online through consistent long-form YouTube videos and short-form content — without the stress of editing, repurposing, and managing everything themselves.";

export const BOOKING_URL = "https://calendar.app.google/Vw4ZeVMYXk5SHv6t8";

/*
 * Google appointment pages only allow iframe embedding with ?gv=true
 * (Google's official embed format). If the popup ever renders blank,
 * replace this with the canonical embed URL from Google Calendar →
 * appointment schedule → "Embed on a website".
 */
export const BOOKING_EMBED_URL = `${BOOKING_URL}?gv=true`;

export const CONTACT_EMAIL = "hello@trinovacreatives.com";

export const NAV_LINKS = [
  { label: "Why Trinova", href: "#why-trinova" },
  { label: "Services", href: "#services" },
  { label: "Who We Help", href: "#who-we-help" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
] as const;

export const SOCIAL_LINKS = [
  { label: "YouTube", href: "https://youtube.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
] as const;
