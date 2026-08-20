"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { projects } from "@/data/content";
import { useReducedMotion, useIsMobile } from "@/hooks/useReducedMotion";

const campaignSizes = [
  { width: 280, height: 380 },
  { width: 340, height: 460 },
  { width: 300, height: 400 },
  { width: 360, height: 480 },
  { width: 320, height: 420 },
];

function MobileCampaignList() {
  const items = projects.slice(0, 5);

  return (
    <section
      data-nav-theme="light"
      className="bg-[#f7f4ef] px-6 py-20 md:px-10"
      aria-label="Recent campaigns"
    >
      <div className="mb-10 flex items-end justify-between">
        <p className="editorial-label text-[#8a8580]">Recent Campaigns</p>
        <Link href="/work" className="nav-link text-[#6b6560]">
          All Work
        </Link>
      </div>
      <div className="space-y-6">
        {items.map((project, i) => (
          <Link
            key={project.id}
            href={`/work#${project.id}`}
            className="group block"
            data-cursor="open"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e4de]">
              <Image
                src={project.cover}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-active:scale-[1.02]"
                style={{ objectPosition: project.coverPosition }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <p className="editorial-label text-white/60">0{i + 1}</p>
                <p className="font-display mt-1 text-xl text-white">
                  {project.title}
                </p>
                <p className="editorial-label mt-1 text-white/50">
                  {project.category} / {project.year}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CampaignRail() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  const items = projects.slice(0, 5);

  useEffect(() => {
    if (reducedMotion || isMobile || !sectionRef.current || !trackRef.current)
      return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-campaign-card]");

      const getScrollDistance = () =>
        Math.max(track.scrollWidth - window.innerWidth + 160, 0);

      const scrollTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollDistance() + window.innerHeight * 0.5}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      cards.forEach((card) => {
        const inner = card.querySelector("[data-campaign-inner]");
        const meta = card.querySelector("[data-campaign-meta]");

        if (inner) {
          gsap.fromTo(
            inner,
            { scale: 0.9, opacity: 0.35, filter: "brightness(0.85)" },
            {
              scale: 1,
              opacity: 1,
              filter: "brightness(1)",
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: "left 75%",
                end: "left 30%",
                scrub: true,
              },
            }
          );

          gsap.to(inner, {
            scale: 0.9,
            opacity: 0.35,
            filter: "brightness(0.85)",
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: "left 30%",
              end: "left 10%",
              scrub: true,
            },
          });
        }

        if (meta) {
          gsap.fromTo(
            meta,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                containerAnimation: scrollTween,
                start: "left 60%",
                end: "left 40%",
                scrub: true,
              },
            }
          );

          gsap.to(meta, {
            opacity: 0,
            y: -8,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: "left 35%",
              end: "left 15%",
              scrub: true,
            },
          });
        }
      });

      if (labelRef.current) {
        gsap.from(labelRef.current.children, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  if (reducedMotion || isMobile) {
    return <MobileCampaignList />;
  }

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative overflow-hidden bg-[#f7f4ef]"
      aria-label="Recent campaigns"
    >
      <div
        ref={labelRef}
        className="absolute top-10 left-6 z-10 flex w-[calc(100%-3rem)] items-end justify-between md:top-14 md:left-10 md:w-auto md:gap-24"
      >
        <p className="editorial-label text-[#8a8580]">Recent Campaigns</p>
        <Link
          href="/work"
          data-cursor="open"
          className="nav-link text-[#6b6560]"
        >
          All Work
        </Link>
      </div>

      <div className="flex h-[100svh] items-center">
        <div
          ref={trackRef}
          className="flex items-center gap-6 px-6 pt-24 will-change-transform md:gap-10 md:px-10 md:pt-28"
        >
          {items.map((project, index) => {
            const size = campaignSizes[index % campaignSizes.length];
            return (
              <Link
                key={project.id}
                href={`/work#${project.id}`}
                data-campaign-card
                data-cursor="open"
                className="group shrink-0"
                style={{ width: size.width }}
              >
                <div
                  data-campaign-inner
                  className="relative overflow-hidden bg-[#e8e4de]"
                  style={{ height: size.height }}
                >
                  <Image
                    src={project.cover}
                    alt={project.title}
                    fill
                    sizes={`${size.width}px`}
                    className="object-cover"
                    style={{ objectPosition: project.coverPosition }}
                  />
                </div>
                <div data-campaign-meta className="mt-4 flex items-baseline justify-between">
                  <div>
                    <p className="editorial-label text-[#8a8580]">
                      0{index + 1} — {project.category}
                    </p>
                    <p className="font-display mt-1 text-xl text-[#0a0a0a]">
                      {project.title}
                    </p>
                  </div>
                  <span className="editorial-label text-[#8a8580]">
                    {project.year}
                  </span>
                </div>
              </Link>
            );
          })}
          <div className="shrink-0 w-[15vw]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
