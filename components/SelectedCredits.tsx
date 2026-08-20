import { selectedCredits } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

export function SelectedCredits() {
  return (
    <section className="border-y border-[#0a0a0a]/8 bg-white px-6 py-10 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="studio-label mb-6">{selectedCredits.label}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 md:gap-x-10">
            {selectedCredits.items.map((item) => (
              <li
                key={item}
                className="text-base font-medium tracking-[-0.02em] text-[#0a0a0a] md:text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        </SectionReveal>
      </div>
    </section>
  );
}
