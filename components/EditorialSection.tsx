"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { editorialSpreads } from "@/data/content";
import { ImageReveal } from "@/components/ImageReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function EditorialSection() {
  const reducedMotion = useReducedMotion();
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (reducedMotion || !statementRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.from(statementRef.current, {
        y: 30,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: statementRef.current,
          start: "top 80%",
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <>
      <section
        data-nav-theme="light"
        className="flex min-h-[50vh] items-center bg-[#f7f4ef] px-6 py-24 md:min-h-[60vh] md:px-10"
      >
        <p
          ref={statementRef}
          className="font-display max-w-3xl text-[clamp(1.75rem,4vw,3rem)] font-light leading-[1.25] text-[#1c1c1c]"
        >
          The frame holds what words cannot — silence, structure, and the
          architecture of presence.
        </p>
      </section>

      {editorialSpreads.map((spread, index) => (
        <section
          key={spread.id}
          data-nav-theme={index % 2 === 0 ? "dark" : "light"}
          className={`relative ${index % 2 === 0 ? "bg-[#0a0a0a]" : "bg-[#f7f4ef]"}`}
        >
          {index % 2 === 0 ? (
            <div className="grid min-h-[100svh] md:grid-cols-[1fr_1.4fr]">
              <div className="flex flex-col justify-end px-6 py-16 md:px-10 md:py-24">
                <p className="editorial-label mb-6 text-white/50">
                  Editorial — 0{index + 1}
                </p>
                <p className="font-display max-w-sm text-2xl font-light leading-snug text-white/90 md:text-3xl">
                  {spread.caption}
                </p>
              </div>
              <div className="relative min-h-[60vh] md:min-h-full">
                <ImageReveal
                  src={spread.image}
                  alt={`Editorial spread ${index + 1}`}
                  position={spread.position}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="h-full min-h-[60vh] md:min-h-full"
                />
              </div>
            </div>
          ) : (
            <div className="relative min-h-[100svh]">
              <div className="absolute inset-0 min-h-[100svh]">
                <ImageReveal
                  src={spread.image}
                  alt={`Editorial spread ${index + 1}`}
                  position={spread.position}
                  sizes="100vw"
                  className="h-full min-h-[100svh] w-full"
                />
              </div>
              <div className="relative z-10 flex min-h-[100svh] items-end justify-end px-6 pb-16 md:px-10 md:pb-24">
                <p className="font-display max-w-md text-right text-xl font-light leading-snug text-white md:text-3xl">
                  {spread.caption}
                </p>
              </div>
            </div>
          )}
        </section>
      ))}
    </>
  );
}
