"use client";

import { siteConfig, socialLinks } from "@/data/site";
import { SocialIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 px-6 py-5 lg:py-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 lg:flex-row lg:justify-between lg:gap-6">
        <p className="font-display text-[0.95rem] tracking-[0.2em] uppercase">
          <span className="text-white">Break.</span>{" "}
          <span className="text-white">Compete.</span>{" "}
          <span className="text-white">Win.</span>{" "}
          <span className="text-cb-blue">Grow.</span>
        </p>

        <ul className="flex flex-wrap items-center justify-center gap-3.5">
          {socialLinks.map((social) => {
            const icon = (
              <SocialIcon
                id={social.id}
                title={social.label}
                className={`h-[1.1rem] w-[1.1rem] transition-opacity duration-200 ${
                  social.id === "ebay" || social.id === "whatnot"
                    ? "text-[#F5AF02]"
                    : "text-white"
                }`}
              />
            );

            return (
              <li key={social.id}>
                {social.href ? (
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="inline-flex opacity-85 hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cb-blue"
                  >
                    {icon}
                  </a>
                ) : (
                  <span
                    aria-label={`${social.label} (link coming soon)`}
                    title={`${social.label} — link coming soon`}
                    className="inline-flex opacity-75"
                  >
                    {icon}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        <p className="flex flex-wrap items-center justify-center gap-x-3 text-[0.72rem] tracking-[0.16em] uppercase sm:text-[0.76rem]">
          <span className="text-white/90">{siteConfig.handle}</span>
          <span className="hidden h-3 w-px bg-white/25 sm:block" aria-hidden />
          <span>
            <span className="text-white">breaker</span>
            <span className="text-cb-blue">invitational.com</span>
          </span>
        </p>
      </div>
    </footer>
  );
}
