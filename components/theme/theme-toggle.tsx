"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import { MoonIcon, type MoonIconHandle } from "@/components/ui/moon";
import { SunIcon, type SunIconHandle } from "@/components/ui/sun";
// import { SunMoonIcon, type SunMoonIconHandle } from "@/components/ui/sun-moon";
import { useThemeToggle } from "@/components/ui/skiper-ui/skiper26";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/skiper-ui/skiper101";
import { cn } from "@/lib/utils";

const THEME_ORDER = ["light", "dark" /* , "system" */ /* , "warm" */] as const;
type ThemeName = (typeof THEME_ORDER)[number];

const THEME_LABEL: Record<ThemeName, string> = {
  light: "Light",
  dark: "Dark",
  // system: "System",
  // warm: "Warm",
};

function getNextTheme(current: string | undefined): ThemeName {
  const idx = THEME_ORDER.indexOf(current as ThemeName);
  return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    target.isContentEditable ||
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT"
  );
}

const emptySubscribe = () => () => {};

export function ThemeToggle({
  className,
  bordered = true,
  tooltipSide = "bottom",
  enableShortcut = false,
}: {
  className?: string;
  bordered?: boolean;
  tooltipSide?: "top" | "right" | "bottom" | "left";
  enableShortcut?: boolean;
}) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const moonRef = useRef<MoonIconHandle>(null);
  const sunRef = useRef<SunIconHandle>(null);
  // const sunMoonRef = useRef<SunMoonIconHandle>(null);
  const { setCrazyDarkTheme, setCrazyLightTheme /* , setCrazySystemTheme */ } =
    useThemeToggle({
      variant: "circle",
      start: "top-right",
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

    const rect = buttonRef.current?.getBoundingClientRect();
    const origin = rect
      ? {
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        }
      : undefined;

    if (nextTheme === "dark") {
      setCrazyDarkTheme(origin);
    // } else if (nextTheme === "system") {
    //   setCrazySystemTheme(origin);
    } else {
      setCrazyLightTheme(origin);
    }
  };

  const handleToggleRef = useRef(handleToggle);
  useEffect(() => {
    handleToggleRef.current = handleToggle;
  });

  useEffect(() => {
    if (!enableShortcut) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() !== "t") return;
      if (isEditableTarget(event.target)) return;

      handleToggleRef.current();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableShortcut]);

  const startIconAnimation = () => {
    if (reduceMotion) return;
    if (currentTheme === "dark") {
      moonRef.current?.startAnimation();
    // } else if (currentTheme === "system") {
    //   sunMoonRef.current?.startAnimation();
    } else {
      sunRef.current?.startAnimation();
    }
  };

  const stopIconAnimation = () => {
    moonRef.current?.stopAnimation();
    sunRef.current?.stopAnimation();
    // sunMoonRef.current?.stopAnimation();
  };

  const tooltipLabel = `Switch to ${THEME_LABEL[nextTheme].toLowerCase()} mode`;

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          ref={buttonRef}
          type="button"
          onClick={handleToggle}
          onMouseEnter={startIconAnimation}
          onMouseLeave={stopIconAnimation}
          onFocus={startIconAnimation}
          onBlur={stopIconAnimation}
          aria-label={tooltipLabel}
          aria-keyshortcuts="T"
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
          /* ) : currentTheme === "system" ? (
            <SunMoonIcon
              ref={sunMoonRef}
              size={16}
              className="inline-flex items-center justify-center"
              aria-hidden="true"
            /> */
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
      <TooltipContent side={tooltipSide}>
        <span className="inline-flex items-center gap-1.5">
          {tooltipLabel}
          <kbd className="rounded border border-current/20 px-1 font-mono text-[10px] leading-tight opacity-70">
            T
          </kbd>
        </span>
      </TooltipContent>
    </Tooltip>
  );
}
