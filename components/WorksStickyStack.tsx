"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { projects } from "@/data/content";
import type { Project } from "@/data/content";
import { useReducedMotion, useIsMobile } from "@/hooks/useReducedMotion";
import { useScrollReady } from "@/components/providers/SmoothScrollProvider";

const FALLBACK_ACCENTS = ["#00BFFF", "#fd5c63"];

function WorkStackCard({
  project,
  index,
  cardRef,
}: {
  project: Project;
  index: number;
  cardRef: (el: HTMLDivElement | null) => void;
}) {
  const accent = project.accentColor ?? FALLBACK_ACCENTS[index % 2];

  return (
    <div
      ref={cardRef}
      className="absolute inset-0 overflow-hidden rounded-3xl border border-[#0a0a0a]/8 bg-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.12)]"
      style={{ backgroundColor: `${accent}14`, zIndex: index + 1 }}
    >
      <Image
        src={project.cover}
        alt={`${project.title} — ${project.category}`}
        fill
        priority={index === 0}
        sizes="(min-width: 1024px) 1024px, 100vw"
        className="object-contain p-8 drop-shadow-[0_16px_32px_rgba(0,0,0,0.12)] sm:p-14"
        style={{ objectPosition: project.coverPosition ?? "center center" }}
      />

      <span className="absolute top-5 left-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sm font-semibold text-[#0a0a0a] shadow-sm backdrop-blur-sm sm:top-7 sm:left-7">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-white via-white/85 to-transparent p-6 sm:p-8">
        <div>
          <h3 className="text-xl font-medium text-[#0a0a0a] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-[#737373]">
            {project.category} · {project.year}
          </p>
        </div>
        <Link
          href={`/works/${project.slug}`}
          aria-label={`Open ${project.title}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0a0a0a] text-white transition-transform duration-300 hover:scale-110"
        >
          <span aria-hidden="true" className="text-xl leading-none">
            →
          </span>
        </Link>
      </div>
    </div>
  );
}

function MobileWorksList() {
  return (
    <section className="border-t border-[#0a0a0a]/8 px-6 pb-20 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/works/${project.slug}`}
            className="block overflow-hidden rounded-3xl border border-[#0a0a0a]/8 bg-white shadow-sm"
          >
            <div className="relative aspect-[4/5]">
              <Image
                src={project.cover}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: project.coverPosition }}
              />
              <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-sm font-semibold text-[#0a0a0a] shadow-sm">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-medium text-[#0a0a0a]">{project.title}</h3>
              <p className="mt-1 text-sm text-[#737373]">
                {project.category} · {project.year}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function WorksStickyStack() {
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const scrollReady = useScrollReady();
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (
      reducedMotion ||
      isMobile ||
      !scrollReady ||
      !sectionRef.current ||
      !pinRef.current
    ) {
      return;
    }

    registerGsapPlugins();

    const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
    const count = cards.length;
    if (count < 2) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        if (index > 0) {
          gsap.set(card, { yPercent: 105, scale: 0.96 });
        }
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${(count - 1) * window.innerHeight}`,
          pin: pinRef.current,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      for (let index = 1; index < count; index += 1) {
        timeline.to(
          cards[index - 1],
          {
            y: -100,
            scale: 0.88,
            opacity: 0.35,
            duration: 1,
            ease: "none",
          },
          index - 1
        );
        timeline.to(
          cards[index],
          {
            yPercent: 0,
            scale: 1,
            duration: 1,
            ease: "none",
          },
          index - 1
        );
      }

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollReady, reducedMotion, isMobile]);

  if (isMobile || reducedMotion) {
    return <MobileWorksList />;
  }

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#0a0a0a]/8 bg-[#fafafa]"
      style={{ height: `${Math.max(projects.length, 1) * 100}vh` }}
      aria-label="All collections"
    >
      <div
        ref={pinRef}
        className="works-sticky-stack relative flex h-svh w-full items-center justify-center overflow-hidden"
      >
        <div className="relative h-[85%] w-full max-w-5xl px-6 sm:px-10">
          {projects.map((project, index) => (
            <WorkStackCard
              key={project.slug}
              project={project}
              index={index}
              cardRef={(el) => {
                cardRefs.current[index] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
