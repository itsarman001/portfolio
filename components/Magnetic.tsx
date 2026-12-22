"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

const MAGNETIC_SPRING = {
  stiffness: 350,
  damping: 14,
  mass: 0.45,
} as const;

const LAYOUT_SPRING = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.95,
} as const;

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  layout?: boolean;
}

export function Magnetic({
  children,
  className,
  strength = 0.35,
  layout = false,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
  };

  const resetPosition = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      layout={layout && !reduceMotion}
      transition={reduceMotion ? { duration: 0 } : LAYOUT_SPRING}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPosition}
      onPointerCancel={resetPosition}
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      style={reduceMotion ? undefined : { x, y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
