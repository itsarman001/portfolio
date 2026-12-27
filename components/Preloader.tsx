"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const WORDMARK_LINES = ["Welcome to the", "Portfolio"] as const;
const HOLD_MS = 2200;
const CHAR_START_DELAY_S = 0.25;
const CHAR_STAGGER_S = 0.05;
const EXIT_DURATION_S = 0.6;

/**
 * Synchronous inline script placed in <head> so the preloader curtain covers
 * the page BEFORE first paint on full page loads (skipped when
 * prefers-reduced-motion is enabled). Does not replay on client-side navigation.
 */
export const PRELOADER_INIT_SCRIPT = `(function(){try{if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-loader","pending");}}catch(e){}})();`;

function getLineOffsets(lines: readonly string[]) {
  const offsets: number[] = [];
  let cursor = 0;
  for (const line of lines) {
    offsets.push(cursor);
    cursor += line.length;
  }
  return offsets;
}

const LINE_OFFSETS = getLineOffsets(WORDMARK_LINES);

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.getAttribute("data-loader") !== "pending") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.removeAttribute("data-loader");
      return;
    }

    let cancelled = false;
    let doneTimer = 0;

    const startRaf = window.requestAnimationFrame(() => {
      if (cancelled) return;
      setVisible(true);
      doneTimer = window.setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, HOLD_MS);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startRaf);
      window.clearTimeout(doneTimer);
    };
  }, []);

  const handleExitComplete = () => {
    document.documentElement.removeAttribute("data-loader");
  };

  return (
    <>
      <noscript>
        <style>{".preloader-curtain{display:none!important}"}</style>
      </noscript>
      <AnimatePresence onExitComplete={handleExitComplete}>
        {visible ? (
          <motion.div
            key="preloader"
            aria-hidden="true"
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{
              duration: EXIT_DURATION_S,
              ease: [0.7, 0, 0.2, 1],
              type: "tween",
            }}
            className="preloader-curtain fixed inset-0 z-[100] flex items-center justify-center bg-background p-10 text-foreground motion-reduce:hidden"
          >
            <motion.div
              initial={{ opacity: 0.001, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.15,
                duration: 0.6,
                ease: [0.44, 0, 0.56, 1],
                type: "tween",
              }}
              className="flex flex-col items-center justify-center text-center select-none"
            >
              {WORDMARK_LINES.map((line, lineIndex) => {
                const offset = LINE_OFFSETS[lineIndex];
                return (
                  <p
                    key={line}
                    className="font-heading text-4xl leading-[1.1] font-normal italic tracking-tight text-foreground sm:text-5xl"
                  >
                    {Array.from(line).map((char, charIndex) => (
                      <motion.span
                        key={`${lineIndex}-${charIndex}`}
                        initial={{
                          filter: "blur(10px)",
                          opacity: 0.001,
                          y: 10,
                        }}
                        animate={{
                          filter: "blur(0px)",
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          type: "spring",
                          bounce: 0,
                          duration: 0.4,
                          delay:
                            CHAR_START_DELAY_S +
                            (offset + charIndex) * CHAR_STAGGER_S,
                        }}
                        className="inline-block whitespace-pre"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </p>
                );
              })}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
