import Link from "next/link";
import type { Project } from "@/data/content";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SectionReveal } from "@/components/SectionReveal";
import { buildProjectBentoItems } from "@/lib/projectBento";
import { getProjectIndex, getProjectNeighbors } from "@/lib/projects";

export function CollectionDetail({ project }: { project: Project }) {
  const index = getProjectIndex(project.slug);
  const { prev, next } = getProjectNeighbors(project.slug);
  const bentoItems = buildProjectBentoItems(project);

  return (
    <main id="main-content">
      <section className="border-b border-[#0a0a0a]/8 bg-white px-6 pt-28 pb-10 md:px-10 md:pt-32 md:pb-12">
        <div className="mx-auto max-w-[1400px]">
          <SectionReveal>
            <Link
              href="/works"
              className="text-link mb-8 inline-flex text-[#737373] hover:text-[#0a0a0a]"
            >
              ← All work
            </Link>
            <p className="studio-label mb-4">
              {String(index + 1).padStart(2, "0")} · {project.category} /{" "}
              {project.year}
            </p>
            <h1 className="section-heading max-w-4xl text-[#0a0a0a]">
              {project.title}
            </h1>
            <p className="section-copy mt-6 max-w-2xl">{project.description}</p>
          </SectionReveal>

          <SectionReveal delay={100}>
            <dl className="mt-8 grid gap-5 border-t border-[#0a0a0a]/8 pt-8 sm:grid-cols-2 md:grid-cols-4">
              <div>
                <dt className="studio-label mb-1">Photography</dt>
                <dd className="text-sm font-medium">{project.photographer}</dd>
              </div>
              <div>
                <dt className="studio-label mb-1">Creative direction</dt>
                <dd className="text-sm font-medium">
                  {project.creativeDirector}
                </dd>
              </div>
              <div>
                <dt className="studio-label mb-1">Location</dt>
                <dd className="text-sm font-medium">{project.location}</dd>
              </div>
              <div>
                <dt className="studio-label mb-1">Category</dt>
                <dd className="text-sm font-medium">{project.category}</dd>
              </div>
            </dl>
          </SectionReveal>
        </div>
      </section>

      <section
        className="bg-white px-3 pb-14 md:px-6 md:pb-20"
        aria-label={`${project.title} gallery`}
      >
        <div className="mx-auto max-w-[1400px]">
          <GalleryGrid items={bentoItems} priorityCount={4} />
        </div>
      </section>

      <section className="border-t border-[#0a0a0a]/8 bg-[#fafafa] px-6 py-10 md:px-10 md:py-12">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {prev ? (
            <Link href={`/works/${prev.slug}`} className="text-link text-[#0a0a0a]">
              ← {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/works/${next.slug}`}
              className="text-link text-right text-[#0a0a0a] md:ml-auto"
            >
              {next.title} →
            </Link>
          ) : null}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
