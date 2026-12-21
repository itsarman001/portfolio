"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bot, ChevronsUpDown, Mail } from "lucide-react";
import { MyAvatar } from "@/components/Avatar";
import { useAgentMode } from "@/components/AgentModeProvider";
import {
  DynamicIsland,
  DynamicIslandView,
} from "@/components/beui/dynamic-island";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";

const TOP_BAR_ROUTES = [
  { label: "Experience", fullLabel: "Experience", href: "/experience" },
  { label: "Projects", fullLabel: "Projects", href: "/projects" },
  { label: "About", fullLabel: "About", href: "/about" },
  { label: "Skills", fullLabel: "Skills", href: "/skills" },
] as const;

const ISLAND_ROUTES = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
] as const;

const SCROLL_SECTIONS = [
  { id: "about-me", label: "About" },
  { id: "experience-section", label: "Experience" },
  { id: "projects-section", label: "Projects" },
  { id: "skills", label: "Skills" },
] as const;

const COLLAPSE_THRESHOLD = 100;
const EXPAND_THRESHOLD = 60;

function getRouteLabel(pathname: string): string {
  if (pathname.startsWith("/experience")) return "Experience";
  if (pathname.startsWith("/projects")) return "Projects";
  if (pathname.startsWith("/about")) return "About";
  if (pathname.startsWith("/skills")) return "Skills";
  return "Home";
}

function ActionButtons({
  vertical = false,
  bordered = false,
}: {
  vertical?: boolean;
  bordered?: boolean;
}) {
  const { agentMode, toggleAgentMode } = useAgentMode();
  const iconButtonClass = cn(
    "inline-flex items-center justify-center transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    bordered
      ? "size-9 rounded-full border border-border bg-card/80 text-foreground"
      : "size-8 rounded-md text-muted-foreground hover:text-foreground",
  );

  return (
    <div
      className={cn(
        "flex items-center gap-2",
        vertical ? "flex-col" : "flex-row",
      )}
    >
      <a
        href={`mailto:${about.social.email}`}
        aria-label="Send email"
        title="Contact via email"
        className={iconButtonClass}
      >
        <Mail className="size-4" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={toggleAgentMode}
        aria-pressed={agentMode}
        aria-label={agentMode ? "Exit agent mode" : "Switch to agent mode"}
        title={agentMode ? "Exit agent mode" : "Agent mode (markdown view)"}
        className={cn(
          iconButtonClass,
          agentMode &&
            (bordered
              ? "border-primary bg-muted text-foreground ring-1 ring-primary"
              : "bg-muted text-foreground"),
        )}
      >
        <Bot className="size-4" aria-hidden="true" />
      </button>
      <ThemeToggle bordered={bordered} />
    </div>
  );
}

export const Header = () => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [scrollSection, setScrollSection] = useState("Home");
  const islandContainerRef = useRef<HTMLDivElement>(null);
  const islandTriggerRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const wasExpandedRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > COLLAPSE_THRESHOLD) return true;
        if (prev && y < EXPAND_THRESHOLD) {
          setIslandExpanded(false);
          setScrollSection("Home");
          return false;
        }
        return prev;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SCROLL_SECTIONS.flatMap((s) => {
      const el = document.getElementById(s.id);
      return el ? [{ el, label: s.label }] : [];
    });

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          const match = elements.find((item) => item.el === visible[0].target);
          if (match) setScrollSection(match.label);
        } else if (window.scrollY <= EXPAND_THRESHOLD) {
          setScrollSection("Home");
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    for (const { el } of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (islandExpanded) {
      wasExpandedRef.current = true;
      const frame = requestAnimationFrame(() => {
        firstMenuLinkRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }

    if (wasExpandedRef.current && scrolled) {
      wasExpandedRef.current = false;
      const frame = requestAnimationFrame(() => {
        islandTriggerRef.current?.focus();
      });
      return () => cancelAnimationFrame(frame);
    }
    wasExpandedRef.current = false;
  }, [islandExpanded, scrolled]);

  useEffect(() => {
    if (!islandExpanded) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIslandExpanded(false);
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        islandContainerRef.current &&
        !islandContainerRef.current.contains(event.target as Node)
      ) {
        setIslandExpanded(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [islandExpanded]);

  const activeLabel =
    pathname === "/" ? scrollSection : getRouteLabel(pathname);

  return (
    <>
      <header
        aria-label="Primary navigation"
        className={cn(
          "flex flex-wrap items-center justify-between gap-3 transition-opacity duration-200",
          scrolled ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <div className="flex shrink-0 items-center gap-2.5">
          <MyAvatar />
          <Link
            href="/"
            className="whitespace-nowrap text-sm font-medium tracking-tight text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            {about.name}
          </Link>
        </div>

        <nav className="flex flex-wrap items-center gap-3 sm:gap-4">
          <ul className="flex items-center gap-1 sm:gap-2">
            {TOP_BAR_ROUTES.map((route) => {
              const isActive = pathname.startsWith(route.href);
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className={cn(
                      "rounded-md px-2 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "font-medium text-foreground underline decoration-primary underline-offset-4"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {route.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ActionButtons />
        </nav>
      </header>

      <AnimatePresence>
        {scrolled ? (
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
          >
            <div
              ref={islandContainerRef}
              className={cn(
                "pointer-events-auto flex gap-2",
                islandExpanded ? "items-start" : "items-center",
              )}
            >
              <DynamicIsland
                view={islandExpanded ? "expanded" : null}
                minWidth={264}
                compact={
                  <button
                    ref={islandTriggerRef}
                    type="button"
                    onClick={() => setIslandExpanded(true)}
                    aria-expanded={islandExpanded}
                    aria-label={`Open navigation menu (current: ${activeLabel})`}
                    className="flex w-full items-center justify-between gap-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                  >
                    <span className="flex items-center gap-2.5">
                      <MyAvatar asLink={false} className="size-6 rounded-md" />
                      <span className="whitespace-nowrap font-medium text-foreground">
                        {about.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="text-xs text-muted-foreground">
                        {activeLabel}
                      </span>
                      <ChevronsUpDown
                        className="size-3.5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                }
              >
                <DynamicIslandView id="expanded" className="p-4">
                  <div className="flex items-start gap-6">
                    <div className="flex flex-col gap-2.5">
                      <MyAvatar asLink={false} className="size-16 rounded-xl" />
                      <div>
                        <p className="whitespace-nowrap text-sm font-semibold text-foreground">
                          {about.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {about.role}
                        </p>
                      </div>
                    </div>

                    <nav aria-label="Island navigation">
                      <ul className="flex flex-col gap-1">
                        {ISLAND_ROUTES.map((route, idx) => {
                          const isCurrent =
                            route.href === "/"
                              ? pathname === "/" && activeLabel === "Home"
                              : pathname.startsWith(route.href) ||
                                (pathname === "/" &&
                                  activeLabel === route.label);

                          return (
                            <li key={route.href}>
                              <Link
                                ref={idx === 0 ? firstMenuLinkRef : undefined}
                                href={route.href}
                                onClick={() => setIslandExpanded(false)}
                                className={cn(
                                  "block rounded-md px-2.5 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  isCurrent
                                    ? "bg-muted font-medium text-foreground"
                                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                                )}
                              >
                                {route.label}
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </nav>
                  </div>
                </DynamicIslandView>
              </DynamicIsland>

              <ActionButtons vertical={islandExpanded} bordered />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};
