"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, registerGsapPlugins } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { MediaItem } from "@/data/content";

type MediaRevealProps = {
  media: MediaItem;
  priority?: boolean;
  className?: string;
  sizes?: string;
  reveal?: boolean;
  fadeOnScroll?: boolean;
  fit?: "cover" | "contain";
};

export function MediaReveal({
  media,
  priority = false,
  className = "",
  sizes = "100vw",
  reveal = true,
  fadeOnScroll = false,
  fit = "cover",
}: MediaRevealProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const hasVideo = media.type === "video" && media.src.length > 0;
  const position = media.position ?? "center center";

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    video.play().catch(() => {
      /* autoplay blocked — poster remains visible */
    });
  }, [hasVideo, media.src]);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !mediaWrapRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      if (reveal) {
        gsap.fromTo(
          mediaWrapRef.current,
          {
            clipPath: "inset(100% 0 0 0)",
            scale: 1.06,
            opacity: 0.4,
          },
          {
            clipPath: "inset(0% 0 0 0)",
            scale: 1,
            opacity: 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      if (fadeOnScroll) {
        gsap.fromTo(
          mediaWrapRef.current,
          { opacity: 1 },
          {
            opacity: 0.15,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 1.2,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, reveal, fadeOnScroll, media.src]);

  const initialStyle =
    reducedMotion || !reveal
      ? undefined
      : { clipPath: "inset(100% 0 0 0)", opacity: 0.4 };

  const objectClass = fit === "contain" ? "object-contain" : "object-cover";

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      <div
        ref={mediaWrapRef}
        className={`relative h-full w-full will-change-[clip-path,transform,opacity] ${
          fit === "contain" ? "flex items-center justify-center" : ""
        }`}
        style={initialStyle}
      >
        {hasVideo ? (
          <video
            ref={videoRef}
            className={
              fit === "contain"
                ? `h-full w-full max-h-full max-w-full ${objectClass}`
                : `absolute left-1/2 top-1/2 h-full w-full min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 ${objectClass}`
            }
            style={{ objectPosition: position }}
            src={media.src}
            poster={media.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            aria-label={media.alt ?? "Video"}
          />
        ) : media.poster || media.type === "image" ? (
          <Image
            src={media.type === "video" ? media.poster! : media.src}
            alt={media.alt ?? ""}
            fill
            priority={priority}
            sizes={sizes}
            className={objectClass}
            style={{ objectPosition: position }}
          />
        ) : null}
      </div>
    </div>
  );
}
