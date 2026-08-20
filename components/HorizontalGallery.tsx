"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { horizontalGalleryItems } from "@/data/content";
import { useReducedMotion, useIsMobile } from "@/hooks/useReducedMotion";

function VerticalGallery() {
  return (
    <section
      data-nav-theme="light"
      className="bg-[#f7f4ef] px-6 py-24 md:px-10"
      aria-label="Selected sequences"
    >
      <div className="mb-12">
        <p className="editorial-label mb-4 text-[#8a8580]">Gallery</p>
        <h2 className="font-display text-3xl font-light md:text-5xl">
          Selected Sequences
        </h2>
      </div>
      <div className="flex flex-col gap-12">
        {horizontalGalleryItems.map((item, index) => (
          <figure key={item.id} data-cursor="view">
            <div
              className="relative w-full overflow-hidden bg-[#e8e4de]"
              style={{ aspectRatio: `${item.width}/${item.height}` }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: item.position }}
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between">
              <div>
                <p className="editorial-label text-[#8a8580]">{item.title}</p>
                <p className="font-display mt-1 text-xl">{item.subtitle}</p>
              </div>
              <span className="editorial-label text-[#8a8580] opacity-50">
                0{index + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function HorizontalGallery() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || isMobile || !sectionRef.current || !trackRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const totalScroll = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${totalScroll}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  if (reducedMotion || isMobile) {
    return <VerticalGallery />;
  }

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative overflow-hidden bg-[#f7f4ef]"
      aria-label="Horizontal gallery"
    >
      <div className="absolute top-24 left-6 z-10 md:left-10" ref={headerRef}>
        <p className="editorial-label mb-4 text-[#8a8580]">Gallery</p>
        <h2 className="font-display text-4xl font-light text-[#0a0a0a] md:text-5xl">
          Selected Sequences
        </h2>
      </div>

      <div className="flex h-[100svh] items-center">
        <div
          ref={trackRef}
          className="flex items-end gap-8 px-6 pt-40 pb-16 will-change-transform md:gap-12 md:px-10 md:pt-48"
        >
          {horizontalGalleryItems.map((item, index) => (
            <figure
              key={item.id}
              className="group shrink-0"
              data-cursor="view"
              style={{ width: Math.min(item.width, 320) }}
            >
              <div
                className="relative overflow-hidden bg-[#e8e4de]"
                style={{
                  height: item.height,
                  width: Math.min(item.width, 320),
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="320px"
                  className="image-hover object-cover"
                  style={{ objectPosition: item.position }}
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between">
                <div>
                  <p className="editorial-label text-[#8a8580]">{item.title}</p>
                  <p className="font-display mt-1 text-xl text-[#0a0a0a]">
                    {item.subtitle}
                  </p>
                </div>
                <span className="editorial-label text-[#8a8580] opacity-50">
                  0{index + 1}
                </span>
              </figcaption>
            </figure>
          ))}
          <div className="shrink-0 w-[10vw]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
