"use client";

import { HeroBackground } from "@/components/HeroBackground";
import { HeroTitle } from "@/components/HeroTitle";
import { ScrollIndicator } from "@/components/ScrollIndicator";
import { Features } from "@/components/Features";
import { SiteCallouts } from "@/components/SiteCallouts";
import { SiteFooter } from "@/components/SiteFooter";

export function LandingPage() {
  return (
    <div className="overflow-x-hidden bg-cb-black text-white">
      <section className="relative flex min-h-[100svh] flex-col">
        <HeroBackground />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 pb-20 pt-16 sm:pb-24 sm:pt-20">
          <HeroTitle />
        </div>
        <ScrollIndicator />
      </section>

      <Features />
      <SiteCallouts />
      <SiteFooter />
    </div>
  );
}
