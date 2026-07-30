"use client";

import { HeroBackground } from "@/components/HeroBackground";
import { HeroTitle } from "@/components/HeroTitle";
import { Features } from "@/components/Features";
import { SiteCallouts } from "@/components/SiteCallouts";
import { SiteFooter } from "@/components/SiteFooter";

export function LandingPage() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden bg-cb-black text-white lg:h-[100dvh] lg:max-h-[100dvh] lg:overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 flex min-h-[100dvh] flex-col lg:h-full lg:min-h-0">
        <header className="flex shrink-0 items-center justify-center px-0 pt-8 pb-2 sm:pt-10 lg:flex-1 lg:pt-6 lg:pb-0">
          <HeroTitle />
        </header>

        <div className="mt-auto flex shrink-0 flex-col">
          <Features />
          <SiteCallouts />
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}
