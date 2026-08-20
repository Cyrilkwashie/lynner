import Link from "next/link";
import { homeCta } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

export function HomeCta() {
  return (
    <section className="border-t border-[#0a0a0a]/8 bg-[#0a0a0a] px-6 py-20 text-white md:px-10 md:py-28" data-nav-theme="dark">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <h2 className="section-heading max-w-2xl text-white">
            {homeCta.headline}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/65 md:text-[1.05rem]">
            {homeCta.body}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${homeCta.email}`}
              className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-medium tracking-[-0.01em] text-[#0a0a0a] transition-opacity hover:opacity-85"
            >
              {homeCta.email}
            </a>
            <Link href={homeCta.secondaryHref} className="text-link text-white/80 hover:text-white">
              {homeCta.secondaryCta} →
            </Link>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
