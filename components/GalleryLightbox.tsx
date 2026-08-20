"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { GalleryBentoItem } from "@/data/content";

function LightboxMedia({ item }: { item: GalleryBentoItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const position = item.position ?? "center center";
  const alt = item.alt ?? "Gallery frame";

  useEffect(() => {
    if (item.type !== "video") return;
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => {});
    return () => video.pause();
  }, [item]);

  if (item.type === "video") {
    return (
      <video
        ref={videoRef}
        className="max-h-[90svh] max-w-[95vw] object-contain"
        style={{ objectPosition: position }}
        src={item.src}
        poster={item.poster}
        controls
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
      width={2400}
      height={3000}
      className="max-h-[90svh] max-w-[95vw] object-contain"
      style={{ objectPosition: position }}
      sizes="95vw"
      priority
    />
  );
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: {
  items: GalleryBentoItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const item = items[activeIndex];
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < items.length - 1;

  const goPrev = useCallback(() => {
    if (hasPrev) onNavigate(activeIndex - 1);
  }, [activeIndex, hasPrev, onNavigate]);

  const goNext = useCallback(() => {
    if (hasNext) onNavigate(activeIndex + 1);
  }, [activeIndex, hasNext, onNavigate]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt ?? "Gallery frame"}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        aria-label="Close gallery"
      />

      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20 md:top-6 md:right-6"
        aria-label="Close"
      >
        ×
      </button>

      {hasPrev ? (
        <button
          type="button"
          onClick={goPrev}
          className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white transition-colors hover:bg-white/20 md:left-6"
          aria-label="Previous"
        >
          ‹
        </button>
      ) : null}

      {hasNext ? (
        <button
          type="button"
          onClick={goNext}
          className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white transition-colors hover:bg-white/20 md:right-6"
          aria-label="Next"
        >
          ›
        </button>
      ) : null}

      <div className="relative z-[1] flex max-h-full max-w-full items-center justify-center">
        <LightboxMedia item={item} />
      </div>

      <p className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 text-sm text-white/60 md:bottom-6">
        {activeIndex + 1} / {items.length}
      </p>
    </div>
  );
}
