"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { recentWorkIntro, projects } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";
import type { Project } from "@/data/content";

function CarouselCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/works/${project.slug}`}
      className="group block w-[280px] shrink-0 sm:w-[320px] md:w-[360px]"
    >
      <article>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e5e5e5]">
          <Image
            src={project.cover}
            alt={project.title}
            fill
            sizes="360px"
            className="image-hover object-cover"
            style={{ objectPosition: project.coverPosition ?? "center center" }}
          />
        </div>
        <div className="mt-4 px-1">
          <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#0a0a0a]">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-[#737373]">
            {project.category} · {project.year}
          </p>
        </div>
      </article>
    </Link>
  );
}

export function WorkCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const loop = [...projects, ...projects];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const start = () => track.classList.add("is-in-view");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "120px 0px 0px 0px" }
    );

    observer.observe(section);

    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      start();
      observer.disconnect();
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-white py-16 md:py-24"
      aria-labelledby="recent-work-heading"
      data-nav-theme="light"
    >
      <div className="mx-auto mb-10 max-w-6xl px-6 md:mb-14 md:px-10">
        <SectionReveal>
          <p className="studio-label mb-4">{recentWorkIntro.label}</p>
          <h2 id="recent-work-heading" className="section-heading text-[#0a0a0a]">
            {recentWorkIntro.headline}
          </h2>
          <p className="section-copy mt-5">{recentWorkIntro.body}</p>
        </SectionReveal>
      </div>

      <div className="relative mb-10 overflow-hidden">
        <div
          ref={trackRef}
          className="marquee-track gap-5 px-6 will-change-transform md:gap-6 md:px-10"
        >
          {loop.map((project, index) => (
            <CarouselCard key={`${project.slug}-${index}`} project={project} />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Link href={recentWorkIntro.ctaHref} className="text-link text-[#0a0a0a]">
          {recentWorkIntro.cta} →
        </Link>
      </div>
    </section>
  );
}
