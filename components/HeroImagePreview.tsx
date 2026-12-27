"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";

interface HeroImagePreviewProps {
  label: string;
  thumbnailSrc: string;
  previewSrc: string;
  previewAlt: string;
  previewWidth?: number;
  previewHeight?: number;
  thumbnailClassName?: string;
  previewClassName?: string;
  previewImageClassName?: string;
  triggerClassName?: string;
}

export function HeroImagePreview({
  label,
  thumbnailSrc,
  previewSrc,
  previewAlt,
  previewWidth = 360,
  previewHeight = 360,
  thumbnailClassName,
  previewClassName,
  previewImageClassName,
  triggerClassName,
}: HeroImagePreviewProps) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const thumbRef = useRef<HTMLImageElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const touchToggleRef = useRef(false);

  // Split label so the inline thumbnail stays glued to the first word after it.
  const spaceIndex = label.indexOf(" ");
  const firstWord = spaceIndex === -1 ? label : label.slice(0, spaceIndex);
  const rest = spaceIndex === -1 ? "" : label.slice(spaceIndex + 1);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      const target = event.target as Node | null;
      if (triggerRef.current && target && !triggerRef.current.contains(target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (touchToggleRef.current) {
      touchToggleRef.current = false;
      return;
    }
    setOpen(nextOpen);
  };

  return (
    <HoverCard open={open} onOpenChange={handleOpenChange}>
      <HoverCardTrigger
        delay={80}
        closeDelay={120}
        render={
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={open}
            onPointerDown={(event) => {
              if (event.pointerType === "touch") {
                touchToggleRef.current = true;
              }
            }}
            onClick={(event) => {
              if (touchToggleRef.current || event.detail === 0) {
                touchToggleRef.current = false;
                setOpen((prev) => !prev);
              }
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(":focus-visible")) {
                setOpen(true);
              }
            }}
            onBlur={() => setOpen(false)}
            className={cn(
              "inline cursor-pointer rounded-sm p-0 text-left align-baseline font-semibold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              triggerClassName,
            )}
          />
        }
      >
        <span className="whitespace-nowrap">
          <Image
            ref={thumbRef}
            src={thumbnailSrc}
            alt=""
            aria-hidden="true"
            width={24}
            height={24}
            sizes="24px"
            className={cn(
              "mr-1.5 inline-block size-[1.15em] align-[-0.2em] object-cover",
              thumbnailClassName,
            )}
          />
          <span>{firstWord}</span>
        </span>
        {rest ? ` ${rest}` : null}
      </HoverCardTrigger>

      <HoverCardContent
        keepMounted
        anchor={thumbRef}
        side="top"
        sideOffset={8}
        align="center"
        collisionPadding={12}
        className="pointer-events-none"
      >
        <AnimatePresence>
          {open ? (
            <motion.div
              key="preview"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.2, y: 18 }
              }
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.2, y: 14 }
              }
              transition={
                reduceMotion
                  ? { duration: 0.14 }
                  : {
                      type: "spring",
                      stiffness: 380,
                      damping: 28,
                      mass: 0.72,
                    }
              }
              className={cn(
                "overflow-hidden rounded-2xl border border-border/80 bg-card p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.16)] [transform-origin:var(--transform-origin)] dark:border-border dark:shadow-[0_18px_42px_rgba(0,0,0,0.55)]",
                previewClassName,
              )}
            >
              <Image
                src={previewSrc}
                alt={previewAlt}
                width={previewWidth}
                height={previewHeight}
                sizes="192px"
                className={cn(
                  "block h-auto w-full rounded-[10px] object-cover",
                  previewImageClassName,
                )}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </HoverCardContent>
    </HoverCard>
  );
}
