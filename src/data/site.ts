export const siteConfig = {
  name: "The Breaker Invitational",
  presenter: "CB Authentics",
  title: "The Breaker Invitational | Presented by CB Authentics",
  description:
    "The premier live memorabilia breaking competition, presented by CB Authentics.",
  url: "https://breakerinvitational.com",
  handle: "@cbauthentics",
  domain: "breakerinvitational.com",
} as const;

export const features = [
  {
    id: "mansion",
    title: "Luxury Mansion",
    description: "Stay, relax and create at a world-class estate.",
  },
  {
    id: "golf",
    title: "Golf + More",
    description: "Hit the course and compete in unforgettable challenges.",
  },
  {
    id: "content",
    title: "Content Everywhere",
    description: "Create. Compete. Build your brand.",
  },
  {
    id: "champion",
    title: "One Champion",
    description: "Earn the belt. Make history.",
  },
  {
    id: "expenses",
    title: "All Expenses Covered",
    description: "Lodging, golf, meals and more.",
  },
] as const;

/**
 * Social destinations — replace `href` values when final URLs are ready.
 * Placeholder "#" until real destinations are supplied. Do not invent URLs.
 */
export const socialLinks = [
  { id: "tiktok", label: "TikTok", href: "#" },
  { id: "facebook", label: "Facebook", href: "#" },
  { id: "instagram", label: "Instagram", href: "#" },
  { id: "youtube", label: "YouTube", href: "#" },
  { id: "twitch", label: "Twitch", href: "#" },
  { id: "discord", label: "Discord", href: "#" },
  { id: "whatnot", label: "Whatnot", href: "#" },
  { id: "ebay", label: "eBay", href: "#" },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];
