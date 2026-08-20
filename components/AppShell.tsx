"use client";

import { useCallback, useEffect, useState } from "react";
import { Navigation } from "@/components/Navigation";
import { OpeningSequence } from "@/components/OpeningSequence";

const INTRO_KEY = "akosua-intro-complete";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [introReady, setIntroReady] = useState(false);
  const [checkDone, setCheckDone] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(INTRO_KEY) === "1") {
      setIntroReady(true);
    }
    setCheckDone(true);
  }, []);

  const handleIntroComplete = useCallback(() => {
    sessionStorage.setItem(INTRO_KEY, "1");
    setIntroReady(true);
  }, []);

  const showIntro = checkDone && !introReady;

  return (
    <>
      {showIntro ? <OpeningSequence onComplete={handleIntroComplete} /> : null}

      <div
        className={
          showIntro ? "invisible h-[100svh] overflow-hidden" : "min-h-full"
        }
      >
        <Navigation />
        {children}
      </div>
    </>
  );
}
