"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { /* Flame, */ Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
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
}: {
  className?: string;
  bordered?: boolean;
}) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const currentTheme: ThemeName = mounted
    ? ((THEME_ORDER.includes(theme as ThemeName)
        ? theme
        : resolvedTheme) as ThemeName) ?? "light"
    : "light";

  const nextTheme = getNextTheme(currentTheme);

  const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
    const apply = () => setTheme(nextTheme);

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (
      prefersReducedMotion ||
      typeof document === "undefined" ||
      !("startViewTransition" in document)
    ) {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = document.startViewTransition(() => {
      apply();
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 450,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={`Switch to ${THEME_LABEL[nextTheme]} theme`}
      title={`Theme: ${THEME_LABEL[currentTheme]} (switch to ${THEME_LABEL[nextTheme]})`}
      className={cn(
        "desk-btn-press inline-flex items-center justify-center transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:bg-muted",
        bordered
          ? "desk-chip size-9 rounded-full border border-border bg-card/80 text-foreground"
          : "size-8 rounded-md text-muted-foreground hover:text-foreground",
        className,
      )}
    >
      {currentTheme === "dark" ? (
        <Moon className="size-4" aria-hidden="true" />
      ) : /* currentTheme === "warm" ? (
        <Flame className="size-4" aria-hidden="true" />
      ) : */ (
        <Sun className="size-4" aria-hidden="true" />
      )}
    </button>
  );
}
