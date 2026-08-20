import { galleryPage, galleryItems } from "@/data/content";
import { GalleryGrid } from "@/components/GalleryGrid";
import { SectionReveal } from "@/components/SectionReveal";

export function GallerySection({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section
      id="gallery"
      data-nav-theme="light"
      className={`bg-white px-3 md:px-6 ${
        fullPage
          ? "min-h-[100svh] border-t-0 pt-28 pb-16 md:pt-32 md:pb-24"
          : "border-t border-[#0a0a0a]/8 py-10 md:py-16"
      }`}
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        {fullPage ? (
          <SectionReveal className="mb-10 px-3 md:mb-14 md:px-4">
            <p className="studio-label mb-4">{galleryPage.label}</p>
            <h1 id="gallery-heading" className="section-heading text-[#0a0a0a]">
              {galleryPage.headline}
            </h1>
          </SectionReveal>
        ) : (
          <h2 id="gallery-heading" className="sr-only">
            Gallery
          </h2>
        )}

        <GalleryGrid items={galleryItems} priorityCount={fullPage ? 4 : 0} />
      </div>
    </section>
  );
}
