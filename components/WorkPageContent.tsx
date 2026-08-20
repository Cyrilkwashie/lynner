"use client";

import { worksPageIntro } from "@/data/content";
import { WorksStickyStack } from "@/components/WorksStickyStack";
import { SectionReveal } from "@/components/SectionReveal";

export function WorkPageContent() {
  return (
    <main id="main-content" className="min-h-screen bg-[#fafafa] text-[#0a0a0a]">
      <section className="px-6 pt-28 pb-12 md:px-10 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-7xl">
          <SectionReveal>
            <p className="studio-label mb-4">{worksPageIntro.label}</p>
            <h1 className="section-heading text-[#0a0a0a]">
              {worksPageIntro.headline}
            </h1>
            <p className="section-copy mt-6 max-w-xl">{worksPageIntro.body}</p>
          </SectionReveal>
        </div>
      </section>

      <WorksStickyStack />
    </main>
  );
}
