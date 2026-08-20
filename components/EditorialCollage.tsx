"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { homeEditorial } from "@/data/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function EditorialCollage() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.from("[data-moment-reveal]", {
        y: 32,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const secondary = [homeEditorial.accent, homeEditorial.clip];

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative z-0 bg-[#0a0a0a] pt-20 pb-16 md:pt-28 md:pb-24"
      aria-labelledby="selected-moments-heading"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:px-10">
        {/* Left — dominant frame, contained height */}
        <div data-moment-reveal className="relative">
          <div className="relative aspect-[3/4] max-h-[62vh] w-full overflow-hidden md:max-h-[58vh] md:aspect-[4/5]">
            <Image
              src={homeEditorial.primary.src}
              alt={homeEditorial.primary.alt ?? "Selected moment"}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
              style={{ objectPosition: homeEditorial.primary.position }}
            />
          </div>
          <span className="editorial-label absolute bottom-4 left-4 text-white/40">
            01
          </span>
        </div>

        {/* Right — title + supporting frames */}
        <div className="flex flex-col justify-between gap-10 md:gap-8">
          <div data-moment-reveal>
            <p className="editorial-label mb-4 text-white/45">Selected Moments</p>
            <h2
              id="selected-moments-heading"
              className="font-display max-w-sm text-[clamp(1.75rem,3.5vw,2.75rem)] font-light leading-[1.05] text-[#f7f4ef]"
            >
              Frames from recent work
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {secondary.map((item, i) => (
              <div
                key={item.src}
                data-moment-reveal
                className={`relative aspect-[3/4] overflow-hidden bg-[#1c1c1c] ${
                  i === 1 ? "mt-6 md:mt-10" : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.alt ?? `Moment 0${i + 2}`}
                  fill
                  sizes="(max-width: 768px) 42vw, 18vw"
                  className="object-cover"
                  style={{ objectPosition: item.position }}
                />
                <span className="editorial-label absolute bottom-3 left-3 text-white/40">
                  0{i + 2}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
