"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        {
          clipPath: "inset(0 0 100% 0)",
          opacity: 0.6,
        },
        {
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 1,
          ease: "power3.inOut",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [pathname, reducedMotion]);

  return (
    <div ref={containerRef} className="min-h-screen">
      {children}
    </div>
  );
}
