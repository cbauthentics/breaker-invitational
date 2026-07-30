"use client";

import { siteConfig, socialLinks } from "@/data/site";
import { SocialIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-5 py-4 sm:px-6 lg:py-3.5">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3.5 lg:flex-row lg:justify-between lg:gap-5">
        <p className="font-display text-[0.9rem] tracking-[0.18em] text-white sm:text-[0.95rem]">
          BREAK. COMPETE. WIN.{" "}
          <span className="text-cb-blue">GROW.</span>
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-3 sm:gap-3.5">
          {socialLinks.map((social) => {
            const isPlaceholder = social.href === "#";
            const icon = (
              <SocialIcon
                id={social.id}
                title={social.label}
                className={`h-[1.05rem] w-[1.05rem] ${
                  social.id === "ebay" || social.id === "whatnot"
                    ? "text-[#F5AF02]"
                    : "text-white"
                }`}
              />
            );

            return (
              <li key={social.id}>
                {isPlaceholder ? (
                  <span
                    aria-label={`${social.label} (link coming soon)`}
                    title={`${social.label} — link coming soon`}
                    className="inline-flex opacity-75"
                  >
                    {icon}
                  </span>
                ) : (
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex opacity-85 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cb-blue"
                  >
                    {icon}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <p className="flex flex-wrap items-center justify-center gap-x-3 text-[0.7rem] tracking-[0.14em] sm:text-[0.74rem]">
          <span className="text-white/90">{siteConfig.handle}</span>
          <span className="hidden h-3 w-px bg-white/25 sm:block" aria-hidden />
          <span className="text-cb-blue">{siteConfig.domain}</span>
        </p>
      </div>
    </footer>
  );
}
