export const siteConfig = {
  name: "The Breaker Invitational",
  presenter: "CB Authentics",
  title: "The Breaker Invitational | Presented by CB Authentics",
  description: "The premier live memorabilia breaking competition.",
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
    description: "Hit the course and compete in epic challenges.",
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
    description: "Lodging, golf, meals & more.",
  },
] as const;

/**
 * Social destinations — replace `href` values when final URLs are ready.
 * `href: null` renders a non-linking placeholder.
 */
export const socialLinks = [
  { id: "tiktok", label: "TikTok", href: null },
  { id: "facebook", label: "Facebook", href: null },
  { id: "instagram", label: "Instagram", href: null },
  { id: "youtube", label: "YouTube", href: null },
  { id: "twitch", label: "Twitch", href: null },
  { id: "discord", label: "Discord", href: null },
  { id: "whatnot", label: "Whatnot", href: null },
  { id: "ebay", label: "eBay", href: null },
] as const;

export type SocialId = (typeof socialLinks)[number]["id"];
