import type { Metadata } from "next";
import { GallerySection } from "@/components/GallerySection";
import { SiteFooter } from "@/components/SiteFooter";
import { siteConfig } from "@/data/content";

export const metadata: Metadata = {
  title: `Gallery · ${siteConfig.name}`,
  description:
    "Editorial frames, campaign stills, and motion — a visual diary of recent work.",
};

export default function GalleryPage() {
  return (
    <main>
      <GallerySection fullPage />
      <SiteFooter />
    </main>
  );
}
