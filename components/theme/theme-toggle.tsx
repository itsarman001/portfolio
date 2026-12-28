"use client";

import { useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { MoonIcon, type MoonIconHandle } from "@/components/ui/moon";
import { SunIcon, type SunIconHandle } from "@/components/ui/sun";
import { useThemeToggle } from "@/components/ui/skiper-ui/skiper26";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/skiper-ui/skiper101";
import { cn } from "@/lib/utils";

const THEME_ORDER = ["light", "dark" /* , "warm" */] as const;
type ThemeName = (typeof THEME_ORDER)[number];

const THEME_LABEL: Record<ThemeName, string> = {
  light: "Light",
  dark: "Dark",
  // warm: "Warm",
};

function getNextTheme(current: string | undefined): ThemeName {
  const idx = THEME_ORDER.indexOf(current as ThemeName);
  return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
}

const emptySubscribe = () => () => {};

export function ThemeToggle({
  className,
  bordered = true,
  tooltipSide = "bottom",
}: {
  className?: string;
  bordered?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
}) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const moonRef = useRef<MoonIconHandle>(null);
  const sunRef = useRef<SunIconHandle>(null);
  const { setCrazyDarkTheme, setCrazyLightTheme } = useThemeToggle({
    variant: "rectangle",
    start: "top-down",
    blur: true,
  });
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const currentTheme: ThemeName = mounted
    ? (((THEME_ORDER.includes(theme as ThemeName)
        ? theme
        : resolvedTheme) as ThemeName) ?? "light")
    : "light";

  const nextTheme = getNextTheme(currentTheme);

  const handleToggle = () => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    if (nextTheme === "dark") {
      setCrazyDarkTheme();
    } else {
      setCrazyLightTheme();
    }
  };

  const startIconAnimation = () => {
    if (reduceMotion) return;
    if (currentTheme === "dark") {
      moonRef.current?.startAnimation();
    } else {
      sunRef.current?.startAnimation();
    }
  };

  const stopIconAnimation = () => {
    moonRef.current?.stopAnimation();
    sunRef.current?.stopAnimation();
  };

  const tooltipLabel = `Switch to ${THEME_LABEL[nextTheme].toLowerCase()} mode`;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          onClick={handleToggle}
          onMouseEnter={startIconAnimation}
          onMouseLeave={stopIconAnimation}
          onFocus={startIconAnimation}
          onBlur={stopIconAnimation}
          aria-label={tooltipLabel}
          className={cn(
            "inline-flex items-center justify-center transition-[color,background-color,border-color,transform] duration-150 hover:bg-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
            bordered
              ? "size-9 rounded-full border border-border bg-card/85 text-foreground backdrop-blur-sm hover:border-foreground/25"
              : "size-8 rounded-md text-muted-foreground hover:text-foreground",
            className,
          )}
        >
          {currentTheme === "dark" ? (
            <MoonIcon
              ref={moonRef}
              size={16}
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            />
          ) : (
            <SunIcon
              ref={sunRef}
              size={16}
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            />
          )}
        </button>
      </TooltipTrigger>
      <TooltipContent side={tooltipSide}>{tooltipLabel}</TooltipContent>
    </Tooltip>
  );
}
