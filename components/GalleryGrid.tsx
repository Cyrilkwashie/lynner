"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import type { GalleryBentoItem } from "@/data/content";
import { BentoMediaCell } from "@/components/BentoMediaCell";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { SectionReveal } from "@/components/SectionReveal";

export function GalleryGrid({
  items,
  priorityCount = 0,
}: {
  items: GalleryBentoItem[];
  priorityCount?: number;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="gallery-bento">
        {items.map((item, index) => (
          <SectionReveal
            key={item.id}
            delay={Math.min(index * 35, 420)}
            className="gallery-bento-cell group h-full min-h-0"
            style={
              {
                "--col-sm": item.colSm ?? 1,
                "--row-sm": item.rowSm ?? 1,
                "--col-md": item.col,
                "--row-md": item.row,
              } as CSSProperties
            }
          >
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="relative h-full min-h-[140px] w-full cursor-zoom-in overflow-hidden rounded-xl bg-[#e5e5e5] text-left sm:min-h-[160px] md:min-h-0 md:rounded-2xl"
              aria-label={`Open ${item.alt ?? "gallery frame"} full screen`}
            >
              <BentoMediaCell
                item={item}
                priority={index < priorityCount}
              />
              <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
            </button>
          </SectionReveal>
        ))}
      </div>

      {activeIndex !== null ? (
        <GalleryLightbox
          items={items}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      ) : null}
    </>
  );
}
