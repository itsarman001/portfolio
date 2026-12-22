"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const SHELL_SPRING = {
  type: "spring",
  stiffness: 360,
  damping: 30,
  mass: 0.85,
} as const;

const CONTENT_SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 32,
  mass: 0.8,
} as const;

const COMPACT_RADIUS = 22;
const EXPANDED_RADIUS = 28;
const PILL_WIDTH = 160;
const PILL_HEIGHT = 40;

type IslandContextValue = {
  view: string | null;
};

const IslandContext = createContext<IslandContextValue | null>(null);

function useContentSize() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setSize({ width: el.offsetWidth, height: el.offsetHeight });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setSize({ width: el.offsetWidth, height: el.offsetHeight });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, size] as const;
}

function Slot({
  keyId,
  children,
  className,
}: {
  keyId: string;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={keyId}
      initial={
        reduce
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.94, filter: "blur(4px)" }
      }
      animate={
        reduce
          ? { opacity: 1 }
          : { opacity: 1, scale: 1, filter: "blur(0px)" }
      }
      exit={
        reduce
          ? { opacity: 0, transition: { duration: 0.1 } }
          : {
              opacity: 0,
              scale: 0.94,
              filter: "blur(4px)",
              transition: { duration: 0.14, ease: EASE_OUT },
            }
      }
      transition={reduce ? { duration: 0.15 } : CONTENT_SPRING}
      style={{ transformOrigin: "top center" }}
      className={cn("flex items-center justify-center", className)}
    >
      {children}
    </motion.div>
  );
}

export interface DynamicIslandProps {
  view: string | null;
  compact?: ReactNode;
  children?: ReactNode;
  className?: string;
  minWidth?: number;
}

export function DynamicIsland({
  view,
  compact,
  children,
  className,
  minWidth,
}: DynamicIslandProps) {
  const reduce = useReducedMotion();
  const expanded = view !== null;
  const [sizerRef, size] = useContentSize();
  const contextValue = useMemo(() => ({ view }), [view]);
  const fallbackWidth = Math.max(PILL_WIDTH, minWidth ?? 0);

  return (
    <IslandContext.Provider value={contextValue}>
      <motion.div
        initial={false}
        animate={
          size
            ? {
                width: size.width,
                height: size.height,
                borderRadius: expanded ? EXPANDED_RADIUS : COMPACT_RADIUS,
              }
            : {
                width: fallbackWidth,
                height: PILL_HEIGHT,
                borderRadius: COMPACT_RADIUS,
              }
        }
        transition={reduce ? { duration: 0 } : SHELL_SPRING}
        className={cn(
          "relative inline-flex items-start justify-center overflow-hidden",
          "border border-border bg-card/95 text-card-foreground shadow-lg backdrop-blur-md",
          className,
        )}
      >
        <div
          ref={sizerRef}
          style={minWidth ? { minWidth } : undefined}
          className="w-max"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {!expanded && compact ? (
              <Slot keyId="compact" className="min-h-10 gap-3 px-3.5 py-1.5">
                {compact}
              </Slot>
            ) : null}
          </AnimatePresence>
          {children}
        </div>
      </motion.div>
    </IslandContext.Provider>
  );
}

export interface DynamicIslandViewProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function DynamicIslandView({
  id,
  children,
  className,
}: DynamicIslandViewProps) {
  const ctx = useContext(IslandContext);
  if (!ctx) {
    throw new Error("DynamicIslandView must be used inside <DynamicIsland>");
  }
  const active = ctx.view === id;

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {active ? (
        <Slot keyId={id} className={cn("p-4", className)}>
          {children}
        </Slot>
      ) : null}
    </AnimatePresence>
  );
}
