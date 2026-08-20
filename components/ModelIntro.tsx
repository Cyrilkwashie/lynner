import Link from "next/link";
import Image from "next/image";
import { editorialStatement, homeEditorial } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

const moments = [
  homeEditorial.primary,
  homeEditorial.accent,
  homeEditorial.clip,
];

export function ModelIntro() {
  return (
    <section
      data-nav-theme="light"
      className="border-t border-[#0a0a0a]/8 bg-[#fafafa] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-20">
          <SectionReveal>
            <p className="studio-label mb-4">About</p>
            <h2 className="section-heading text-[#0a0a0a]">
              {editorialStatement.headline}
            </h2>
            <p className="section-copy mt-6">{editorialStatement.body}</p>
            <Link href={editorialStatement.ctaHref} className="text-link mt-8 inline-flex text-[#0a0a0a]">
              {editorialStatement.cta} →
            </Link>
          </SectionReveal>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            <SectionReveal className="col-span-2" delay={80}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#e5e5e5]">
                <Image
                  src={moments[0].src}
                  alt={moments[0].alt ?? "Editorial moment"}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="image-hover object-cover"
                  style={{ objectPosition: moments[0].position }}
                />
              </div>
            </SectionReveal>
            {moments.slice(1).map((item, index) => (
              <SectionReveal key={item.src} delay={140 + index * 60}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#e5e5e5]">
                  <Image
                    src={item.src}
                    alt={item.alt ?? "Editorial moment"}
                    fill
                    sizes="25vw"
                    className="image-hover object-cover"
                    style={{ objectPosition: item.position }}
                  />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
