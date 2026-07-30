import type { SocialId } from "@/data/site";

type IconProps = {
  className?: string;
  title?: string;
};

export function FeatureIcon({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const common = {
    className,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 48 48",
    "aria-hidden": true as const,
  };

  switch (id) {
    case "mansion":
      return (
        <svg {...common}>
          <path d="M7 22.5 24 9l17 13.5V40H7Z" />
          <path d="M18 40V27h12v13" />
          <path d="M11 40h26" />
          <path d="M12 33h5M31 33h5" />
          <path d="M8 41c3.5-3.5 7-3.5 10 0 3.5-3.5 7-3.5 10 0 3.5-3.5 7-3.5 10 0" />
        </svg>
      );
    case "golf":
      return (
        <svg {...common}>
          <path d="M24 7v28" />
          <path d="M24 7l13 6.5L24 20" />
          <circle cx="24" cy="38" r="3.5" />
          <path d="M10 42h28" />
        </svg>
      );
    case "content":
      return (
        <svg {...common}>
          <rect x="9" y="14" width="30" height="22" rx="3" />
          <circle cx="24" cy="25" r="6.5" />
          <circle cx="24" cy="25" r="2.4" fill="currentColor" stroke="none" />
          <path d="M16 14l2.2-4.5h11.6L32 14" />
        </svg>
      );
    case "champion":
      return (
        <svg {...common}>
          <path d="M16 13h16v9c0 6.5-4 10.5-8 10.5S16 28.5 16 22Z" />
          <path d="M16 15.5H11c0 6 2.2 8.5 5 8.5" />
          <path d="M32 15.5h5c0 6-2.2 8.5-5 8.5" />
          <path d="M24 32.5V36" />
          <path d="M17.5 42h13L28.5 36h-9Z" />
        </svg>
      );
    case "expenses":
      return (
        <svg {...common}>
          <rect x="11" y="9" width="20" height="30" rx="2" />
          <path d="M16 18h11M16 24h11M16 30h7" />
          <path d="M29 27.5 40 23l-11 11Z" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcon({
  id,
  className,
  title,
}: IconProps & { id: SocialId }) {
  const props = {
    className,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": title ? undefined : (true as const),
    role: title ? ("img" as const) : undefined,
  };

  switch (id) {
    case "tiktok":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-2.07-2.77v-3.4a6.34 6.34 0 1 0 5.52 6.29V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-.99-.15Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.17 2.09 16.02 2 14.65 2 11.8 2 9.8 3.74 9.8 6.96V9.5H7v4h2.8V22h4.2v-8.5Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M12 7.2A4.8 4.8 0 1 0 12 16.8 4.8 4.8 0 0 0 12 7.2Zm0 7.92a3.12 3.12 0 1 1 0-6.24 3.12 3.12 0 0 1 0 6.24ZM17.52 6.96a1.12 1.12 0 1 1-2.24 0 1.12 1.12 0 0 1 2.24 0Zm3.2 1.14a5.2 5.2 0 0 0-1.42-3.68 5.24 5.24 0 0 0-3.68-1.42c-1.45-.08-5.8-.08-7.24 0a5.2 5.2 0 0 0-3.68 1.42 5.24 5.24 0 0 0-1.42 3.68c-.08 1.45-.08 5.8 0 7.24a5.2 5.2 0 0 0 1.42 3.68 5.27 5.27 0 0 0 3.68 1.42c1.45.08 5.8.08 7.24 0a5.2 5.2 0 0 0 3.68-1.42 5.24 5.24 0 0 0 1.42-3.68c.08-1.45.08-5.79 0-7.24Zm-2.01 8.8a3.07 3.07 0 0 1-1.73 1.73c-1.2.48-4.04.37-5.36.37s-4.17.1-5.36-.37a3.07 3.07 0 0 1-1.73-1.73c-.48-1.2-.37-4.04-.37-5.36s-.1-4.17.37-5.36a3.07 3.07 0 0 1 1.73-1.73c1.2-.48 4.04-.37 5.36-.37s4.17-.1 5.36.37a3.07 3.07 0 0 1 1.73 1.73c.48 1.2.37 4.04.37 5.36s.11 4.17-.37 5.36Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.57A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12C4.5 20.5 12 20.5 12 20.5s7.5 0 9.38-.58a3 3 0 0 0 2.12-2.12A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8ZM9.75 15.57V8.43L15.82 12l-6.07 3.57Z" />
        </svg>
      );
    case "twitch":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M4.25 2 2 4.25v15.5h5.25V22l2.25-2.25h3.75L19.75 12V2H4.25Zm14 9.25-3.25 3.25h-3.75l-2.25 2.25v-2.25H5.5V3.5h12.75v7.75ZM14.5 6.25h-1.75v5H14.5v-5Zm-4.5 0H8.25v5H10v-5Z" />
        </svg>
      );
    case "discord":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M19.27 5.18A17.3 17.3 0 0 0 14.95 4l-.2.37a16.1 16.1 0 0 1 3.9 1.5 15.2 15.2 0 0 0-13.3 0 16 16 0 0 1 3.88-1.5L9.05 4a17.4 17.4 0 0 0-4.32 1.18C1.57 9.27.73 13.25 1.15 17.17a17.5 17.5 0 0 0 5.3 2.68l.68-1.14a11.3 11.3 0 0 1-1.7-.82l.41-.32c3.35 1.55 7 1.55 10.32 0l.41.32c-.54.33-1.11.6-1.7.82l.68 1.14a17.4 17.4 0 0 0 5.3-2.68c.5-4.55-.84-8.5-3.58-11.99ZM8.68 14.73c-1.03 0-1.88-.95-1.88-2.11s.83-2.12 1.88-2.12 1.9.96 1.88 2.12c0 1.16-.84 2.11-1.88 2.11Zm6.64 0c-1.03 0-1.88-.95-1.88-2.11s.83-2.12 1.88-2.12 1.9.96 1.88 2.12c0 1.16-.83 2.11-1.88 2.11Z" />
        </svg>
      );
    case "whatnot":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M12 2.4 13.7 7h4.8l-3.9 2.9 1.5 4.7L12 11.9 7.9 14.6 9.4 9.9 5.5 7h4.8L12 2.4Zm-6.4 16.2h12.8v1.9H5.6v-1.9Z" />
        </svg>
      );
    case "ebay":
      return (
        <svg {...props}>
          {title ? <title>{title}</title> : null}
          <path d="M3.1 9.4c1.1-.9 2.5-1.3 4-1.3 2.7 0 4.4 1.5 4.4 4.1 0 2.8-1.8 4.4-4.5 4.4-1.4 0-2.6-.4-3.5-1.1l1.1-1.5c.6.5 1.4.8 2.3.8 1.4 0 2.3-.8 2.3-2.4S7 9.9 5.6 9.9c-.7 0-1.3.2-1.8.5L3.1 9.4Zm9.4-.9h2.1v1.1c.5-.8 1.3-1.3 2.4-1.3 1.9 0 3.1 1.3 3.1 3.5v4.5h-2.1v-4.2c0-1.2-.5-1.9-1.5-1.9-.9 0-1.6.7-1.6 1.9v4.2h-2.1V8.5h-.3Zm9.2 7.8c-.4.2-.9.3-1.4.3-1.5 0-2.4-.9-2.4-2.4V11h-1.2V9.3h1.2V7.4h2.1v1.9h1.8V11h-1.8v2.8c0 .6.3.9.8.9.3 0 .6-.1.8-.2l.1 1.8Z" />
        </svg>
      );
    default:
      return null;
  }
}
