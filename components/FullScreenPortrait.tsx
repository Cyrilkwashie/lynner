"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { portraitMoment, siteConfig } from "@/data/content";
import { ImageReveal } from "@/components/ImageReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function FullScreenPortrait() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !titleRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.to(titleRef.current, {
        y: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "center center",
          scrub: 1.5,
        },
      });

      gsap.to(titleRef.current, {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "70% bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative isolate z-0 min-h-[100svh] overflow-hidden bg-[#0a0a0a]"
      aria-label="Portrait moment"
    >
      <div ref={stickyRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <ImageReveal
          src={portraitMoment.image}
          alt={`${siteConfig.name} — full screen portrait`}
          position={portraitMoment.position}
          sizes="100vw"
          className="absolute inset-0 min-h-[100svh] w-full"
          data-cursor="view"
        />

        <div className="pointer-events-none relative z-10 flex h-full items-center justify-center px-6">
          <h2
            ref={titleRef}
            className="font-display text-center text-[clamp(2rem,10vw,5.5rem)] font-light leading-[1] tracking-[0.04em] text-white uppercase"
          >
            {siteConfig.name.split(" ").map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
