"use client";

import { useEffect, useRef } from "react";

export function BlueprintGrid() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!canHover || reduceMotion) return;

    let rafId = 0;
    let x = -9999;
    let y = -9999;

    const apply = () => {
      rafId = 0;
      el.style.setProperty("--bp-x", `${x}px`);
      el.style.setProperty("--bp-y", `${y}px`);
      el.style.opacity = "1";
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!document.documentElement.classList.contains("dark")) return;
      x = event.clientX;
      y = event.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    };

    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="blueprint-grid-root pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden dark:block"
    >
      <div className="blueprint-grid-base absolute inset-0" />
      <div
        ref={glowRef}
        className="blueprint-grid-glow absolute inset-0 opacity-0 transition-opacity duration-200"
      />
    </div>
  );
}
