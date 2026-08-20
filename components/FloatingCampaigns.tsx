"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { projects, campaignFloatLayout } from "@/data/content";
import { useReducedMotion, useIsDesktop } from "@/hooks/useReducedMotion";
import { useScrollReady } from "@/components/providers/SmoothScrollProvider";

function MobileCampaignStack() {
  const items = campaignFloatLayout.map((layout) => ({
    layout,
    project: projects[layout.projectIndex],
  }));

  return (
    <section
      data-nav-theme="light"
      className="bg-[#f7f4ef] px-6 py-20 md:px-10"
      aria-label="Recent campaigns"
    >
      <div className="mb-10 flex items-end justify-between">
        <p className="editorial-label text-[#8a8580]">Recent Campaigns</p>
        <Link href="/work" className="nav-link text-[#6b6560]">
          All Work
        </Link>
      </div>
      <div className="space-y-8">
        {items.map(({ project }, i) => (
          <Link
            key={`${project.id}-${i}`}
            href={`/work#${project.id}`}
            className="group block"
            style={{
              marginLeft: i % 2 === 0 ? "0" : "12%",
              marginRight: i % 2 === 0 ? "12%" : "0",
            }}
            data-cursor="open"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e4de]">
              <Image
                src={project.cover}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-active:scale-[1.02]"
                style={{ objectPosition: project.coverPosition }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                <p className="editorial-label text-white/60">
                  0{i + 1} — {project.category}
                </p>
                <p className="font-display mt-1 text-lg text-white">
                  {project.title}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function FloatingCampaigns() {
  const reducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const scrollReady = useScrollReady();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const mouseOffset = useRef({ x: 0, y: 0 });

  const items = campaignFloatLayout.map((layout, index) => ({
    layout,
    project: projects[layout.projectIndex],
    index,
  }));

  useEffect(() => {
    if (
      !scrollReady ||
      reducedMotion ||
      !isDesktop ||
      !sectionRef.current ||
      !stageRef.current
    ) {
      return;
    }

    registerGsapPlugins();
    const stage = stageRef.current;
    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      const driftLayers = gsap.utils.toArray<HTMLElement>("[data-float-drift]");
      const idleLayers = gsap.utils.toArray<HTMLElement>("[data-float-idle]");
      const enterLayers = gsap.utils.toArray<HTMLElement>("[data-float-enter]");

      idleLayers.forEach((layer, i) => {
        const layout = campaignFloatLayout[i];
        const floatX = layout.floatX ?? 0;

        gsap.to(layer, {
          y: `+=${10 + (i % 3) * 3}`,
          x: `+=${floatX}`,
          duration: layout.floatDuration,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          overwrite: "auto",
        });
      });

      enterLayers.forEach((layer) => {
        gsap.fromTo(
          layer,
          { opacity: 0, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 45%",
              scrub: 0.6,
            },
          }
        );
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: stage,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      });

      driftLayers.forEach((layer, i) => {
        const layout = campaignFloatLayout[i];

        gsap.fromTo(
          layer,
          { x: 0, y: 0 },
          {
            x: () =>
              layout.driftX + mouseOffset.current.x * (layout.z / 6) * 16,
            y: () =>
              layout.driftY + mouseOffset.current.y * (layout.z / 6) * 16,
            ease: "none",
            overwrite: "auto",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      if (labelRef.current) {
        gsap.from(labelRef.current.children, {
          y: 24,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            once: true,
          },
        });
      }
    }, section);

    const onMouseMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      mouseOffset.current = {
        x: (e.clientX - rect.left) / rect.width - 0.5,
        y: (e.clientY - rect.top) / rect.height - 0.5,
      };
      ScrollTrigger.update();
    };

    const refresh = () => ScrollTrigger.refresh();

    stage.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", refresh);

    requestAnimationFrame(refresh);
    const refreshTimer = window.setTimeout(refresh, 400);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("resize", refresh);
      stage.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, [scrollReady, reducedMotion, isDesktop]);

  if (reducedMotion || !isDesktop) {
    return <MobileCampaignStack />;
  }

  return (
    <section
      ref={sectionRef}
      data-nav-theme="light"
      className="relative h-[260vh] bg-[#f7f4ef]"
      aria-label="Recent campaigns"
    >
      <div
        ref={stageRef}
        className="relative flex h-[100svh] w-full items-center justify-center overflow-hidden"
        style={{ perspective: "1400px" }}
      >
        <div
          ref={labelRef}
          className="pointer-events-none absolute top-12 left-6 z-50 flex w-[calc(100%-3rem)] items-end justify-between md:top-16 md:left-10 md:w-auto md:gap-32"
        >
          <div>
            <p className="editorial-label text-[#8a8580]">Recent Campaigns</p>
            <p className="font-display mt-2 hidden text-2xl font-light text-[#0a0a0a]/30 md:block">
              In motion
            </p>
          </div>
          <Link
            href="/work"
            data-cursor="open"
            className="nav-link pointer-events-auto text-[#6b6560]"
          >
            All Work
          </Link>
        </div>

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          aria-hidden="true"
        >
          <div className="absolute top-1/2 left-[15%] h-px w-[70%] -translate-y-1/2 bg-[#0a0a0a]" />
          <div className="absolute top-[20%] left-1/2 h-[60%] w-px -translate-x-1/2 bg-[#0a0a0a]" />
        </div>

        {items.map(({ layout, project, index }) => (
          <div
            key={`float-${index}-${project.id}`}
            data-float-drift
            className="absolute will-change-transform"
            style={{
              left: layout.left,
              top: layout.top,
              width: layout.width,
              zIndex: layout.z,
            }}
          >
            <div data-float-enter>
              <Link
                href={`/work#${project.id}`}
                data-cursor="open"
                className="group block"
              >
                <div data-float-idle>
                  <div
                    className="relative overflow-hidden bg-[#e8e4de] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] transition-shadow duration-700 group-hover:shadow-[0_32px_64px_-12px_rgba(0,0,0,0.3)]"
                    style={{
                      height: layout.height,
                      transform: `rotate(${layout.rotate}deg)`,
                    }}
                  >
                    <Image
                      src={project.cover}
                      alt={project.title}
                      fill
                      sizes={`${layout.width}px`}
                      className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                      style={{ objectPosition: project.coverPosition }}
                      onLoad={() => ScrollTrigger.refresh()}
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                  </div>
                  <div
                    className="pointer-events-none mt-3 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                    style={{ transform: `rotate(${layout.rotate}deg)` }}
                  >
                    <p className="editorial-label text-[#8a8580]">
                      0{index + 1} — {project.category}
                    </p>
                    <p className="font-display mt-0.5 text-lg text-[#0a0a0a]">
                      {project.title}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
