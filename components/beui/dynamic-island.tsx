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
  type Ref,
} from "react";
import { cn } from "@/lib/utils";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const SHELL_SPRING = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.95,
} as const;

const CONTENT_TRANSITION = {
  duration: 0.22,
  ease: EASE_OUT,
} as const;

const COMPACT_RADIUS = 22;
const EXPANDED_RADIUS = 28;
const PILL_WIDTH = 160;
const PILL_HEIGHT = 40;

type IslandContextValue = {
  view: string | null;
};

const IslandContext = createContext<IslandContextValue | null>(null);

function useContentSize(key: string | null) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(
    null,
  );

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setSize({ width: el.offsetWidth, height: el.offsetHeight });
  }, [key]);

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
  ref,
  children,
  className,
}: {
  ref?: Ref<HTMLDivElement>;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      initial={reduce ? { opacity: 0 } : { opacity: 0, filter: "blur(4px)" }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)" }}
      exit={
        reduce
          ? { opacity: 0, transition: { duration: 0.1 } }
          : {
              opacity: 0,
              filter: "blur(4px)",
              transition: { duration: 0.12, ease: EASE_OUT },
            }
      }
      transition={reduce ? { duration: 0.12 } : CONTENT_TRANSITION}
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
  const [sizerRef, size] = useContentSize(view);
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
          className="relative w-max"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {!expanded && compact ? (
              <Slot key="compact" className="min-h-11 gap-3.5 px-4.5 py-2">
                {compact}
              </Slot>
            ) : expanded ? (
              <Slot key={view ?? "expanded"}>{children}</Slot>
            ) : null}
          </AnimatePresence>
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

  if (!active) return null;

  return <div className={cn("p-4", className)}>{children}</div>;
}
