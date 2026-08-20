import { siteConfig } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";
import { SocialLinks } from "@/components/SocialLinks";

const services = ["Bookings", "Editorial", "Campaigns", "Runway"];

export function ContactSection({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section
      id="contact"
      className={`bg-[#fafafa] px-6 md:px-10 ${
        fullPage ? "flex min-h-[100svh] flex-col justify-center pt-28 py-32 md:pt-32" : "py-24 md:py-32"
      }`}
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto w-full max-w-6xl">
        <SectionReveal>
          <p className="studio-label mb-6">Book now</p>
          <h2 id="contact-heading" className="section-heading text-[#0a0a0a]">
            Work with {siteConfig.name}
          </h2>
          <p className="section-copy mt-6 max-w-xl">
            Available for editorial, campaign, runway, and portrait bookings
            worldwide. Based in {siteConfig.location}.
          </p>
        </SectionReveal>

        <SectionReveal delay={100}>
          <ul className="mt-8 flex flex-wrap gap-3">
            {services.map((service) => (
              <li
                key={service}
                className="rounded-full border border-[#0a0a0a]/10 bg-white px-4 py-2 text-sm font-medium text-[#404040]"
              >
                {service}
              </li>
            ))}
          </ul>
        </SectionReveal>

        <div className="mt-12 grid gap-6 border-t border-[#0a0a0a]/8 pt-10 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          <SectionReveal delay={140}>
            <p className="studio-label mb-2">Email</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-link break-all text-[#0a0a0a]"
            >
              {siteConfig.email}
            </a>
          </SectionReveal>

          <SectionReveal delay={180}>
            <p className="studio-label mb-3">Social</p>
            <SocialLinks showHandles={false} />
          </SectionReveal>

          <SectionReveal delay={220}>
            <p className="studio-label mb-2">Agency</p>
            <a
              href={siteConfig.agency.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-[#0a0a0a]"
            >
              {siteConfig.agency.name}
            </a>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}

/** @deprecated Use SiteFooter instead */
export function Footer() {
  return null;
}
