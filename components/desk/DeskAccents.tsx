import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StickyNoteProps {
  children: ReactNode;
  tilt?: "left" | "right";
  className?: string;
}

export function StickyNote({
  children,
  tilt = "right",
  className,
}: StickyNoteProps) {
  return (
    <>
      <aside
        aria-label="Margin note"
        className={cn(
          "desk-sticky inline-flex w-fit max-w-[14rem] items-center rounded-[4px] border-[1.5px] border-foreground bg-[var(--sticky)] px-3 py-1.5 text-lg leading-tight font-medium text-foreground shadow-[3px_3px_0_0_var(--foreground)] dark:hidden",
          tilt === "right" ? "rotate-3" : "-rotate-3",
          className,
        )}
      >
        {children}
      </aside>
      <span
        className={cn(
          "hidden items-center font-mono text-xs text-muted-foreground dark:inline-flex",
          className,
        )}
      >
        {"// "}
        {children}
      </span>
    </>
  );
}

export function HandUnderline({
  className,
  stroke = "var(--sticky)",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 12"
      fill="none"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none block h-2.5 w-full dark:hidden",
        className,
      )}
    >
      <path
        d="M2 8.5C24 4.5 52 2.5 84 6C98 7.5 110 6.8 118 4.2"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 28"
      fill="none"
      className={cn(
        "pointer-events-none shrink-0 text-foreground dark:hidden",
        className,
      )}
    >
      <path
        d="M3 20C14 19 28 14 42 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M34 5.5L43 6.6L38.5 14.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
