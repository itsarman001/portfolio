"use client";

import { useEffect, useState } from "react";
import NumberFlow from "@number-flow/react";
import { AnimatePresence, animate, motion } from "motion/react";
import { cn } from "@/lib/utils";

const COUNT_DURATION_S = 1.0;
const HOLD_MS = 100;
const EXIT_DURATION_S = 0.42;
const GRID_CELLS = Array.from({ length: 100 }, (_, i) => i);

/**
 * Synchronous inline script placed in <head> so the loader covers the page
 * BEFORE first paint on every full page load (including reload and hard
 * refresh), unless prefers-reduced-motion is enabled. Does not replay on
 * client-side navigation because RootLayout stays mounted.
 */
export const GRID_LOADER_INIT_SCRIPT = `(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-loader","pending");}}catch(e){}})();`;

function CornerDots() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-1">
      <span className="size-1.5 rounded-full bg-foreground/80 dark:bg-[#7aa2f7]/80" />
      <span className="size-1.5 rounded-full border border-foreground/80 dark:border-[#7aa2f7]/80" />
    </span>
  );
}

function LoaderNote({
  children,
  tilt,
  delay,
  className,
}: {
  children: string;
  tilt: "left" | "right";
  delay: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.72 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 420,
        damping: 24,
        delay,
      }}
      className={cn(className)}
    >
      <div
        className={cn(
          "desk-sticky relative inline-flex max-w-[13.5rem] items-center rounded-[4px] border-[1.5px] border-foreground bg-[var(--sticky)] px-3.5 py-2.5 text-lg leading-tight font-medium text-foreground shadow-[3px_3px_0_0_var(--foreground)] dark:hidden sm:text-xl",
          tilt === "right" ? "rotate-3" : "-rotate-3",
        )}
      >
        <span
          aria-hidden="true"
          className="absolute right-2 top-1.5 size-1.5 rounded-full bg-foreground/60"
        />
        <span className="pr-2">{children}</span>
      </div>
      <span className="hidden font-mono text-xs text-muted-foreground dark:inline-flex">
        {"// "}
        {children}
      </span>
    </motion.div>
  );
}

export function GridLoader() {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState(1);

  useEffect(() => {
    const html = document.documentElement;
    if (html.getAttribute("data-loader") !== "pending") return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      html.removeAttribute("data-loader");
      return;
    }

    let cancelled = false;
    let doneTimer = 0;

    // Schedule activation inside rAF so we avoid synchronous setState in effect
    const startRaf = window.requestAnimationFrame(() => {
      if (cancelled) return;
      setActive(true);
    });

    const controls = animate(1, 100, {
      duration: COUNT_DURATION_S,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (!cancelled) setCount(Math.min(100, Math.max(1, Math.round(latest))));
      },
      onComplete: () => {
        if (cancelled) return;
        setCount(100);
        doneTimer = window.setTimeout(() => {
          if (!cancelled) setActive(false);
        }, HOLD_MS);
      },
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startRaf);
      window.clearTimeout(doneTimer);
      controls.stop();
    };
  }, []);

  const handleExitComplete = () => {
    document.documentElement.removeAttribute("data-loader");
  };

  return (
    <>
      <noscript>
        <style>{".grid-loader-gate{display:none!important}"}</style>
      </noscript>
      <AnimatePresence onExitComplete={handleExitComplete}>
        {active ? (
          <motion.div
            key="grid-loader"
            aria-hidden="true"
            initial={{ opacity: 1, y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: EXIT_DURATION_S,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="grid-loader-gate grid-loader-surface pointer-events-auto fixed inset-0 z-[100] flex flex-col justify-between p-5 sm:p-8 lg:p-12 motion-reduce:hidden"
          >
            {/* Top-right sticky note */}
            <div className="flex justify-end">
              <LoaderNote tilt="right" delay={0.06}>
                From Kolkata, India
              </LoaderNote>
            </div>

            {/* Center loader card */}
            <div className="flex flex-1 items-center justify-center py-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 26,
                }}
                className="desk-card-static w-full max-w-[34rem] p-4 sm:p-6"
              >
                <div className="flex items-center justify-between gap-2 pb-4">
                  <span className="font-mono text-xs font-medium tracking-wider uppercase text-foreground">
                    LOADER
                  </span>
                  <CornerDots />
                </div>

                {/* 4 × 25 matrix: dots in light mode, blueprint boxes in dark mode */}
                <div className="grid-loader-matrix grid grid-cols-[repeat(25,minmax(0,1fr))] gap-1 sm:gap-1.5">
                  {GRID_CELLS.map((cell) => {
                    const filled = cell < count;
                    const current = cell === count - 1 && count < 100;
                    return (
                      <span
                        key={cell}
                        data-filled={filled ? "true" : "false"}
                        data-current={current ? "true" : "false"}
                        className="grid-loader-cell"
                      />
                    );
                  })}
                </div>

                <div className="mt-4 flex justify-end">
                  <span className="font-mono text-xl font-medium tracking-tight text-foreground tabular-nums sm:text-2xl">
                    <NumberFlow
                      value={count}
                      suffix="%"
                      format={{ minimumIntegerDigits: 3 }}
                      transformTiming={{ duration: 160, easing: "ease-out" }}
                      spinTiming={{ duration: 160, easing: "ease-out" }}
                      opacityTiming={{ duration: 120, easing: "ease-out" }}
                    />
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Bottom row: bottom-left sticky note + bottom-right info card */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <LoaderNote tilt="left" delay={0.14}>
                Open to new frontend roles
              </LoaderNote>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 26,
                  delay: 0.1,
                }}
                className="desk-card-static ml-auto w-full max-w-[17rem] p-3.5 sm:p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-heading text-sm font-semibold tracking-tight text-foreground sm:text-base">
                    Now building
                  </p>
                  <CornerDots />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  Commitopia: your GitHub contributions as an isometric world.
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
