import Image from "next/image";
import { processSteps } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

export function ProcessSection() {
  return (
    <section
      data-nav-theme="light"
      className="bg-[#f7f4ef]"
      aria-label="Process"
    >
      {processSteps.map((step, index) => {
        const reversed = index % 2 === 1;

        return (
          <article
            key={step.id}
            className="border-t border-[#0a0a0a]/8"
          >
            <div className="mx-auto grid max-w-6xl md:min-h-[72vh] md:grid-cols-2">
              <div
                className={`relative min-h-[50vh] md:min-h-full ${
                  reversed ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                  style={{ objectPosition: step.position }}
                />
              </div>

              <div
                className={`flex flex-col justify-center px-6 py-16 md:px-10 md:py-24 ${
                  reversed ? "md:order-1 md:pl-16 lg:pl-24" : "md:pr-16 lg:pr-24"
                }`}
              >
                <SectionReveal>
                  <p className="editorial-label mb-5 text-[#8a8580]">
                    Process · {step.id}
                  </p>
                  <h3 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-light leading-[1.05] tracking-[-0.02em] text-[#0a0a0a]">
                    {step.title}
                  </h3>
                  <p className="mt-6 max-w-md text-base leading-[1.75] text-[#6b6560]">
                    {step.body}
                  </p>
                </SectionReveal>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
