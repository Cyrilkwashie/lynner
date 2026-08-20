"use client";

import { Hero } from "@/components/Hero";
import { WorkCarousel } from "@/components/WorkCarousel";
import { ModelIntro } from "@/components/ModelIntro";
import { ModelProfileSection } from "@/components/ModelProfileSection";
import { HomeCta } from "@/components/HomeCta";
import { SiteFooter } from "@/components/SiteFooter";

export function HomeExperience() {
  return (
    <main id="main-content">
      <Hero />
      <ModelIntro />
      <WorkCarousel />
      <ModelProfileSection />
      <HomeCta />
      <SiteFooter />
    </main>
  );
}
