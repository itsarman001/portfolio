"use client";

import { useState, type MouseEvent, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface LinkPreviewMeta {
  title: string;
  handle: string;
  description: string;
  domain: string;
  icon: ReactNode;
}

interface LinkPreviewProps {
  children: ReactNode;
  href: string;
  preview: LinkPreviewMeta;
  className?: string;
}

export function LinkPreview({
  children,
  href,
  preview,
  className,
}: LinkPreviewProps) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const x = useMotionValue(0);
  const translateX = useSpring(x, { stiffness: 140, damping: 16 });

  const handleMouseMove = (event: MouseEvent<HTMLAnchorElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const offsetFromCenter = (event.clientX - rect.left - rect.width / 2) / 2;
    x.set(Math.max(-24, Math.min(24, offsetFromCenter)));
  };

  return (
    <span className="relative inline-block">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => {
          setOpen(false);
          x.set(0);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onMouseMove={handleMouseMove}
        className={cn(
          "inline-flex items-center gap-1 rounded-sm underline decoration-primary/70 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          className,
        )}
      >
        {children}
      </a>

      <AnimatePresence>
        {open ? (
          <motion.span
            role="presentation"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.95 }
            }
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={reduceMotion ? undefined : { x: translateX }}
            className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2.5 hidden -translate-x-1/2 sm:block"
          >
            <span className="block w-60 rounded-xl border border-border bg-card p-3 text-left text-card-foreground shadow-xl">
              <span className="flex items-center gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                  {preview.icon}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-foreground">
                    {preview.title}
                  </span>
                  <span className="block truncate font-mono text-xs text-muted-foreground">
                    {preview.handle}
                  </span>
                </span>
              </span>
              <span className="mt-2.5 block text-xs leading-relaxed text-muted-foreground">
                {preview.description}
              </span>
              <span className="mt-2 inline-block rounded-full border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground">
                {preview.domain}
              </span>
            </span>
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
