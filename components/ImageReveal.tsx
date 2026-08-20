"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ImageRevealProps = {
  src: string;
  alt: string;
  position?: string;
  priority?: boolean;
  className?: string;
  sizes?: string;
  fill?: boolean;
  width?: number;
  height?: number;
};

export function ImageReveal({
  src,
  alt,
  position = "center center",
  priority = false,
  className = "",
  sizes = "100vw",
  fill = true,
  width,
  height,
}: ImageRevealProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !imageWrapRef.current) return;

    registerGsapPlugins();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        {
          clipPath: "inset(100% 0 0 0)",
          scale: 1.05,
        },
        {
          clipPath: "inset(0% 0 0 0)",
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, src]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <div
        ref={imageWrapRef}
        className={`relative min-h-[inherit] h-full w-full ${reducedMotion ? "" : "will-change-[clip-path,transform]"}`}
        style={reducedMotion ? undefined : { clipPath: "inset(100% 0 0 0)" }}
      >
        {fill ? (
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            sizes={sizes}
            className="h-full w-full object-cover"
            style={{ objectPosition: position }}
          />
        )}
      </div>
    </div>
  );
}
