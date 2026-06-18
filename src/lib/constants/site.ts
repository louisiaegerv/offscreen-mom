export const SITE_NAME = "OffscreenMom";
export const SITE_TAGLINE = "Less screen. More Real Life.";
export const SITE_DESCRIPTION =
  "Real-life resources for intentional, screen-free moments. Printables, activities, and tools to help parents connect, create, and make memories that matter.";
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/shop", label: "Shop" },
  { href: "/tools", label: "Tools" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const SOCIAL_LINKS = [
  { href: "https://instagram.com/offscreenmom", label: "Instagram" },
  { href: "https://pinterest.com/offscreenmom", label: "Pinterest" },
  { href: "https://facebook.com/offscreenmom", label: "Facebook" },
];

export const AGE_OPTIONS = ["0–1", "1–3", "3–5", "5–8", "8–12"];
export const LOCATION_OPTIONS = ["indoor", "outdoor", "both"];
export const TIME_OPTIONS = [
  "5 min",
  "10 min",
  "15 min",
  "20 min",
  "30 min",
  "45 min",
  "1 hour",
];
