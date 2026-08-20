import Link from "next/link";
import { modelProfileSection } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

export function ModelProfileSection() {
  return (
    <section
      data-nav-theme="light"
      className="border-t border-[#0a0a0a]/8 bg-[#fafafa] px-6 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <SectionReveal>
            <p className="studio-label mb-4">{modelProfileSection.label}</p>
            <h2 className="section-heading max-w-xl text-[#0a0a0a]">
              {modelProfileSection.headline}
            </h2>
            <p className="section-copy mt-6">{modelProfileSection.body}</p>
            <Link href="/about" className="text-link mt-8 inline-flex text-[#0a0a0a]">
              Full profile →
            </Link>
          </SectionReveal>

          <SectionReveal delay={120}>
            <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {modelProfileSection.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#0a0a0a]/8 bg-white px-6 py-5"
                >
                  <dt className="studio-label mb-1">{stat.label}</dt>
                  <dd className="text-xl font-semibold tracking-[-0.02em] text-[#0a0a0a]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
