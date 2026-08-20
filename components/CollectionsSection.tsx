import Link from "next/link";
import { collectionsIntro, projects } from "@/data/content";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionReveal } from "@/components/SectionReveal";

export function CollectionsSection() {
  return (
    <section
      id="collections"
      data-nav-theme="light"
      className="bg-[#faf8f5] px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="collections-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 grid gap-8 md:mb-20 md:grid-cols-[1fr_1.2fr] md:items-end md:gap-16">
          <SectionReveal>
            <p className="editorial-label mb-4 text-[#8a8580]">
              {collectionsIntro.label}
            </p>
            <h2
              id="collections-heading"
              className="font-display text-[clamp(2.25rem,5vw,3.75rem)] font-light tracking-[-0.02em] text-[#0a0a0a]"
            >
              {collectionsIntro.headline}
            </h2>
          </SectionReveal>

          <SectionReveal delay={100}>
            <p className="max-w-lg text-base leading-[1.75] text-[#6b6560]">
              {collectionsIntro.body}
            </p>
            <Link
              href={collectionsIntro.ctaHref}
              className="nav-link mt-6 inline-flex text-[#0a0a0a]"
            >
              {collectionsIntro.cta} →
            </Link>
          </SectionReveal>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
          {projects.map((project, index) => (
            <SectionReveal key={project.id} delay={index * 80}>
              <ProjectCard project={project} index={index} />
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
