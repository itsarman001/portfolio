"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const GREETINGS = [
  "Hello",
  "नमस्ते",
  "নমস্কার",
  "Hola",
  "Bonjour",
  "こんにちは",
  "Ciao",
  "안녕하세요",
] as const;

const STEP_MS = 170;
const EXIT_DURATION_S = 0.3;

function MultilingualGreeting({ onDone }: { onDone: () => void }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      const immediate = window.setTimeout(onDone, 0);
      return () => window.clearTimeout(immediate);
    }

    if (index >= GREETINGS.length - 1) {
      const doneTimer = window.setTimeout(onDone, STEP_MS);
      return () => window.clearTimeout(doneTimer);
    }

    const nextTimer = window.setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, STEP_MS);

    return () => window.clearTimeout(nextTimer);
  }, [index, onDone, reduceMotion]);

  return (
    <span className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
      {GREETINGS[index]}
    </span>
  );
}

export function GreetingOverlay() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  return (
    <>
      <noscript>
        <style>{".greeting-overlay{display:none!important}"}</style>
      </noscript>
      <AnimatePresence>
        {visible ? (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : EXIT_DURATION_S,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="greeting-overlay pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-background motion-reduce:hidden"
          >
            <MultilingualGreeting onDone={() => setVisible(false)} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
