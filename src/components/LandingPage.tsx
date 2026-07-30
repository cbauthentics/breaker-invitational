"use client";

import { HeroBackground } from "@/components/HeroBackground";
import { HeroTitle } from "@/components/HeroTitle";
import { Features } from "@/components/Features";
import { SiteCallouts } from "@/components/SiteCallouts";
import { SiteFooter } from "@/components/SiteFooter";

export function LandingPage() {
  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden bg-cb-black text-white lg:h-[100dvh] lg:overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 flex min-h-[100dvh] flex-col lg:h-[100dvh]">
        <header className="flex flex-[1.15] items-center justify-center pt-10 pb-4 sm:pt-12 lg:pt-8 lg:pb-2">
          <HeroTitle />
        </header>

        <Features />
        <SiteCallouts />
        <SiteFooter />
      </div>
    </div>
  );
}
