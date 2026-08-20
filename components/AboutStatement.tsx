import Link from "next/link";
import { editorialStatement } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

export function AboutStatement() {
  return (
    <section
      data-nav-theme="light"
      className="border-b border-[#0a0a0a]/8 bg-[#f7f4ef] px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="statement-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20 md:items-end">
        <SectionReveal>
          <h2
            id="statement-heading"
            className="font-display text-[clamp(2.25rem,5vw,4rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#0a0a0a]"
          >
            {editorialStatement.headline}
          </h2>
        </SectionReveal>

        <SectionReveal delay={120}>
          <p className="max-w-xl text-base leading-[1.75] text-[#6b6560] md:text-[1.05rem]">
            {editorialStatement.body}
          </p>
          <Link
            href={editorialStatement.ctaHref}
            className="nav-link mt-8 inline-flex items-center gap-2 text-[#0a0a0a]"
          >
            {editorialStatement.cta} →
          </Link>
        </SectionReveal>
      </div>
    </section>
  );
}
