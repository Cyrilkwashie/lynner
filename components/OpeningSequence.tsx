"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { Logo } from "@/components/Logo";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function OpeningSequence({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const reducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDone(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete();
        },
      });

      tl.from(logoRef.current, {
        y: 20,
        opacity: 0,
        scale: 0.97,
        duration: 0.9,
        ease: "power3.out",
      })
        .to({}, { duration: 0.5 })
        .to(overlayRef.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.9,
          ease: "power4.inOut",
        });
    });

    return () => ctx.revert();
  }, [reducedMotion, onComplete]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0a0a] ${
        done ? "pointer-events-none" : ""
      }`}
      aria-hidden={done}
      style={done ? { visibility: "hidden" } : undefined}
    >
      <div ref={logoRef} className="w-[min(72vw,320px)] px-6">
        <Logo variant="full" theme="dark" priority className="h-auto w-full" />
      </div>
    </div>
  );
}
