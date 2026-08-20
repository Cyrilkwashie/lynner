"use client";

import { useEffect, useRef, useState } from "react";
import { useIsDesktop } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "view" | "open";

export function CustomCursor() {
  const isDesktop = useIsDesktop();
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isDesktop) return;

    const move = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-cursor]");
      if (!el) {
        setMode("default");
        return;
      }
      const cursorType = el.getAttribute("data-cursor");
      setMode(cursorType === "open" ? "open" : "view");
    };

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleOver);

    let raf: number;
    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.15;
      pos.current.y += (target.current.y - pos.current.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleOver);
      cancelAnimationFrame(raf);
    };
  }, [isDesktop, visible]);

  if (!isDesktop) return null;

  const isExpanded = mode !== "default";

  return (
    <div
      ref={cursorRef}
      className="custom-cursor pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className={`flex items-center justify-center rounded-full border border-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExpanded ? "h-16 w-16" : "h-2 w-2 bg-white"
        }`}
      >
        {isExpanded && (
          <span className="font-ui text-[0.6rem] tracking-[0.2em] text-white uppercase">
            {mode === "open" ? "Open" : "View"}
          </span>
        )}
      </div>
    </div>
  );
}
