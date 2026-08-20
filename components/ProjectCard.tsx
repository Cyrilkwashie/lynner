"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/content";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <Link href={`/works/${project.slug}`} className="group block">
      <article>
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#e5e5e5]">
          <Image
            src={project.cover}
            alt={`${project.title} — ${project.category}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="image-hover object-cover"
            style={{ objectPosition: project.coverPosition ?? "center center" }}
          />
        </div>

        <div className="mt-4 px-1">
          <p className="text-xs font-medium text-[#a3a3a3]">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-[#0a0a0a] md:text-2xl">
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
