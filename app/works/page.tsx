import type { Metadata } from "next";
import { WorkPageContent } from "@/components/WorkPageContent";
import { siteConfig } from "@/data/content";

export const metadata: Metadata = {
  title: `Work · ${siteConfig.name}`,
  description:
    "Campaigns, editorials, portraits, and beauty — recent frames from Accra and abroad.",
};

export default function WorksPage() {
  return <WorkPageContent />;
}
