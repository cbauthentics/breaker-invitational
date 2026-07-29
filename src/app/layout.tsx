import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://breakerinvitational.com";
const title = "The Breaker Invitational | Presented by CB Authentics";
const description =
  "The premier live memorabilia breaking competition.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "The Breaker Invitational",
  authors: [{ name: "CB Authentics" }],
  creator: "CB Authentics",
  publisher: "CB Authentics",
  keywords: [
    "Breaker Invitational",
    "CB Authentics",
    "memorabilia breaking",
    "live break",
    "sports cards",
    "competition",
  ],
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "The Breaker Invitational",
    title,
    description,
    images: [
      {
        url: "/landing-page.png",
        width: 1024,
        height: 683,
        alt: "The Breaker Invitational presented by CB Authentics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/landing-page.png"],
    creator: "@CBAUTHENTICS",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#050608",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
