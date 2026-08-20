"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { homeGallery } from "@/data/content";
import { MediaReveal } from "@/components/MediaReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function VisualSequence() {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>("[data-visual-panel]");

      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              start: "top 75%",
              end: "top 25%",
              scrub: 1,
            },
          }
        );

        gsap.to(panel, {
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            start: "center top",
            end: "bottom top",
            scrub: 1,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={rootRef} className="bg-[#0a0a0a]">
      {homeGallery.map((item, index) => (
        <section
          key={item.id}
          data-visual-panel
          data-nav-theme="dark"
          className={`relative overflow-hidden ${
            index % 2 === 0 ? "h-[85svh] md:h-[100svh]" : "h-[70svh] md:h-[90svh]"
          }`}
          aria-label={item.alt ?? `Visual ${item.label}`}
        >
          <MediaReveal
            media={item}
            sizes="100vw"
            className="absolute inset-0 h-full w-full"
          />

          {item.label && (
            <span className="editorial-label pointer-events-none absolute bottom-6 left-6 text-white/30 md:bottom-10 md:left-10">
              {item.label}
            </span>
          )}
        </section>
      ))}
    </div>
  );
}
