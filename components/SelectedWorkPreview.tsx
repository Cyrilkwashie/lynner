"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { projects } from "@/data/content";
import { ProjectCard } from "@/components/ProjectCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function SelectedWorkPreview() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.from("[data-work-preview]", {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const previewProjects = projects.slice(0, 3);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="bg-[#f7f4ef] px-6 py-24 md:px-10 md:py-32"
      aria-labelledby="selected-work-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div
          data-work-preview
          className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="editorial-label mb-4 text-[#8a8580]">Selected Work</p>
            <h2
              id="selected-work-heading"
              className="font-display max-w-lg text-4xl font-light md:text-5xl"
            >
              Recent campaigns & editorials
            </h2>
          </div>
          <Link
            href="/work"
            data-cursor="open"
            className="nav-link shrink-0 text-[#6b6560]"
          >
            View All Work
          </Link>
        </div>

        <div className="grid gap-16 md:grid-cols-3 md:gap-8">
          {previewProjects.map((project, index) => (
            <div key={project.id} data-work-preview>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
