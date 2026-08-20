"use client";

import Link from "next/link";
import { heroContent, siteConfig } from "@/data/content";
import { SectionReveal } from "@/components/SectionReveal";

export function Hero() {
  const media = heroContent.media;

  return (
    <section
      data-nav-theme="dark"
      className="relative h-[100svh] overflow-hidden bg-[#0a0a0a]"
      aria-label="Introduction"
    >
      <div className="absolute inset-0">
        {media.type === "video" && media.src ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={media.poster}
            className="h-full w-full object-cover"
            style={{ objectPosition: media.position }}
          >
            <source src={media.src} type="video/mp4" />
          </video>
        ) : (
          <div
            className="h-full w-full bg-cover bg-center"
            style={{
              backgroundImage: media.poster ? `url(${media.poster})` : undefined,
            }}
          />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/65"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end px-6 pb-10 md:px-10 md:pb-14">
        <div className="mx-auto w-full max-w-7xl">
          <SectionReveal className="max-w-2xl">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.22em] text-white/55">
              {siteConfig.locationShort}
            </p>
            <h1 className="text-[clamp(2.75rem,9vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
              {siteConfig.name}
            </h1>
            <p className="mt-4 text-lg text-white/75 md:text-xl">
              {siteConfig.tagline}
            </p>
            <p className="mt-2 text-sm text-white/50">{siteConfig.availability}</p>
          </SectionReveal>

          <div className="mt-10 flex items-center justify-between gap-4">
            <p className="text-sm text-white/45">Scroll</p>
            <Link
              href="/works"
              className="text-sm font-medium text-white/70 transition-opacity hover:text-white"
            >
              View work →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
