"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { motionSection } from "@/data/content";
import { ImageReveal } from "@/components/ImageReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function MotionSection() {
  const reducedMotion = useReducedMotion();
  const textRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (imageContainerRef.current) {
        gsap.to(imageContainerRef.current, {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: imageContainerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      if (textRef.current) {
        gsap.from(textRef.current.children, {
          x: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      data-nav-theme="dark"
      className="relative overflow-hidden bg-[#0a0a0a] py-24 md:py-32"
      aria-label="Motion"
    >
      <div className="grid gap-12 md:grid-cols-2 md:gap-0">
        <div
          ref={textRef}
          className="flex flex-col justify-center px-6 md:px-10 md:pr-16"
        >
          <p className="editorial-label mb-6 text-white/50">
            {motionSection.label}
          </p>
          <p className="font-display text-[clamp(1.5rem,3vw,2.25rem)] font-light leading-snug text-white/90">
            {motionSection.text}
          </p>
          <Link
            href="/work"
            data-cursor="open"
            className="nav-link mt-12 inline-block w-fit text-white/70 hover:text-white"
          >
            View Selected Work
          </Link>
        </div>

        <div ref={imageContainerRef} className="relative mx-6 h-[70vh] md:mx-0 md:h-[85vh]">
          <ImageReveal
            src={motionSection.image}
            alt="Motion editorial photograph"
            position={motionSection.position}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-full w-full"
            data-cursor="view"
          />
        </div>
      </div>
    </section>
  );
}
