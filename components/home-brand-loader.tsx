"use client";

import { useEffect, useState } from "react";

const introStyles = `
.funoon-home-intro {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  background: #0a0a0a;
  color: #fff;
  overflow: hidden;
  animation: funoon-intro-failsafe 250ms ease 2300ms forwards;
}
.funoon-home-intro svg {
  width: clamp(88px, 12vw, 124px);
  height: auto;
  overflow: visible;
}
.funoon-home-intro rect {
  animation: funoon-bar-pulse 780ms ease-in-out infinite;
}
.funoon-home-intro rect:nth-child(2) { animation-delay: 85ms; }
.funoon-home-intro rect:nth-child(3) { animation-delay: 170ms; }
.funoon-home-intro rect:nth-child(4) { animation-delay: 255ms; }
.funoon-home-intro rect:nth-child(5) { animation-delay: 340ms; }
.funoon-home-intro rect:nth-child(6) { animation-delay: 425ms; }
.funoon-home-intro[data-phase="exit"] {
  pointer-events: none;
  animation: funoon-intro-out 620ms cubic-bezier(.22,.61,.36,1) forwards;
}
.funoon-home-intro[data-phase="exit"] svg {
  animation: funoon-symbol-zoom 620ms cubic-bezier(.55,.08,.26,1) forwards;
}
.funoon-home-intro[data-phase="exit"] rect {
  animation: none;
}
.funoon-home-intro[data-phase="exit"] + .home-hero .hero-layout {
  animation: funoon-hero-zoom 620ms cubic-bezier(.22,.61,.36,1) both;
  transform-origin: center center;
}
@keyframes funoon-bar-pulse {
  0%, 100% { opacity: .28; }
  45%, 65% { opacity: 1; }
}
@keyframes funoon-intro-out {
  0%, 12% { opacity: 1; visibility: visible; }
  100% { opacity: 0; visibility: hidden; }
}
@keyframes funoon-symbol-zoom {
  from { transform: scale(1); opacity: 1; }
  to { transform: scale(6); opacity: 0; }
}
@keyframes funoon-hero-zoom {
  from { transform: scale(1.035); }
  to { transform: scale(1); }
}
@keyframes funoon-intro-failsafe {
  to { opacity: 0; visibility: hidden; pointer-events: none; }
}
@media (prefers-reduced-motion: reduce) {
  .funoon-home-intro { display: none !important; }
  .funoon-home-intro + .home-hero .hero-layout { animation: none !important; }
}
`;

export function HomeBrandLoader() {
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const key = "funoon-home-intro-seen";
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch {}
    if (reduced.matches || seen || window.scrollY > 100) {
      setPhase("done");
      return;
    }

    const start = performance.now();
    let active = true;
    let exiting = false;
    let exitTimer: number | undefined;
    let removeTimer: number | undefined;
    let maxTimer: number | undefined;
    const hero = document.querySelector<HTMLImageElement>(".home-hero .hero-photo img");
    const markSeen = () => {
      try { sessionStorage.setItem(key, "1"); } catch {}
    };
    const reveal = () => {
      if (!active || exiting) return;
      exiting = true;
      if (maxTimer !== undefined) window.clearTimeout(maxTimer);
      exitTimer = window.setTimeout(() => {
        if (!active) return;
        markSeen();
        setPhase("exit");
        removeTimer = window.setTimeout(() => setPhase("done"), 660);
      }, Math.max(0, 350 - (performance.now() - start)));
    };
    const skip = () => {
      exiting = true;
      markSeen();
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (removeTimer !== undefined) window.clearTimeout(removeTimer);
      if (maxTimer !== undefined) window.clearTimeout(maxTimer);
      setPhase("done");
    };
    const onMotionChange = () => { if (reduced.matches) skip(); };
    maxTimer = window.setTimeout(reveal, 1450);
    if (!hero || hero.complete) reveal();
    else {
      hero.addEventListener("load", reveal, { once: true });
      hero.addEventListener("error", reveal, { once: true });
    }
    document.addEventListener("focusin", skip, { once: true });
    reduced.addEventListener("change", onMotionChange);
    return () => {
      active = false;
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (removeTimer !== undefined) window.clearTimeout(removeTimer);
      if (maxTimer !== undefined) window.clearTimeout(maxTimer);
      hero?.removeEventListener("load", reveal);
      hero?.removeEventListener("error", reveal);
      document.removeEventListener("focusin", skip);
      reduced.removeEventListener("change", onMotionChange);
    };
  }, []);

  if (phase === "done") return null;
  return (
    <div className="funoon-home-intro" data-phase={phase} aria-hidden="true">
      <style>{introStyles}</style>
      <svg viewBox="0 0 224 160" fill="currentColor" focusable="false" aria-hidden="true">
        {[0, 40, 80, 120, 160, 200].map((x) => (
          <rect key={x} x={x} y="0" width="24" height="160" rx="12" />
        ))}
      </svg>
    </div>
  );
}
