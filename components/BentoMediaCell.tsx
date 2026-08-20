"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { GalleryBentoItem } from "@/data/content";

export function BentoMediaCell({
  item,
  priority = false,
}: {
  item: GalleryBentoItem;
  priority?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const position = item.position ?? "center center";
  const alt = item.alt ?? "Gallery frame";

  useEffect(() => {
    if (item.type !== "video") return;

    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.2, rootMargin: "80px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [item.type]);

  if (item.type === "video") {
    return (
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: position }}
        src={item.src}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
      />
    );
  }

  return (
    <Image
      src={item.src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 50vw, 33vw"
      className="image-hover pointer-events-none object-cover"
      style={{ objectPosition: position }}
    />
  );
}
