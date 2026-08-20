import Image from "next/image";
import { aboutPage, siteConfig } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";
import { SocialLinks } from "@/components/SocialLinks";

const statEntries = [
  { label: "Height", value: siteConfig.stats.height },
  { label: "Eyes", value: siteConfig.stats.eyes },
  { label: "Hair", value: siteConfig.stats.hair },
  { label: "Shoe", value: siteConfig.stats.shoe },
  { label: "Location", value: siteConfig.stats.location },
  { label: "Agency", value: siteConfig.stats.agency },
];

export function AboutSection({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section
      id="about"
      data-nav-theme="light"
      className={`bg-white px-6 md:px-10 ${
        fullPage ? "min-h-[100svh] pt-28 py-32 md:pt-32 md:py-40" : "py-24 md:py-32"
      }`}
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="studio-label mb-6">About</p>
        </SectionReveal>

        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <SectionReveal delay={60} className="lg:sticky lg:top-32">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#e5e5e5]">
              <Image
                src={aboutPage.image}
                alt={aboutPage.alt}
                fill
                priority={fullPage}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
                style={{ objectPosition: aboutPage.position }}
              />
            </div>
          </SectionReveal>

          <div className="flex flex-col gap-12">
            <SectionReveal delay={100}>
              <h2
                id="about-heading"
                className="section-heading text-[#0a0a0a]"
              >
                {siteConfig.name}
              </h2>
              <p className="mt-4 text-sm font-medium text-[#737373]">
                {siteConfig.tagline} · {siteConfig.locationShort}
              </p>
              <p className="mt-2 text-sm font-medium text-[#737373]">
                {siteConfig.availability}
              </p>
              <p className="section-copy mt-8 max-w-xl">{siteConfig.bio}</p>

              <div className="mt-10">
                <p className="studio-label mb-4">Follow</p>
                <SocialLinks />
              </div>
            </SectionReveal>

            <SectionReveal delay={160}>
              <dl className="grid grid-cols-2 gap-6 rounded-2xl border border-[#0a0a0a]/8 bg-[#fafafa] p-6 md:p-8">
                {statEntries.map((stat) => (
                  <div key={stat.label}>
                    <dt className="studio-label mb-1">{stat.label}</dt>
                    <dd className="text-base font-semibold tracking-[-0.02em] text-[#0a0a0a]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
