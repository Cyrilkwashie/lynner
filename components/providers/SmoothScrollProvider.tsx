"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, registerGsapPlugins } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ScrollContextValue = {
  ready: boolean;
};

const ScrollContext = createContext<ScrollContextValue>({ ready: false });

export function useScrollReady(): boolean {
  return useContext(ScrollContext).ready;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setReady(true);
      return;
    }

    registerGsapPlugins();

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const root = document.documentElement;

    ScrollTrigger.scrollerProxy(root, {
      scrollTop(value) {
        if (arguments.length && value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
      pinType: root.style.transform ? "transform" : "fixed",
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (_time: number, _delta: number, _frame: number, elapsed: number) => {
      lenis.raf(elapsed * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    ScrollTrigger.refresh();

    setReady(true);

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      ScrollTrigger.scrollerProxy(root, {});
      ScrollTrigger.refresh();
      setReady(false);
    };
  }, [reducedMotion]);

  return (
    <ScrollContext.Provider value={{ ready }}>{children}</ScrollContext.Provider>
  );
}
