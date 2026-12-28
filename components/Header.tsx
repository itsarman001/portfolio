"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronsUpDown } from "lucide-react";
import {
  BotMessageSquareIcon,
  type BotMessageSquareHandle,
} from "@/components/ui/bot-message-square";
import {
  MessageCircleIcon,
  type MessageCircleIconHandle,
} from "@/components/ui/message-circle";
import { MyAvatar } from "@/components/Avatar";
import { useAgentMode } from "@/components/AgentModeProvider";
import { Magnetic } from "@/components/Magnetic";
import {
  DynamicIsland,
  DynamicIslandView,
} from "@/components/beui/dynamic-island";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/skiper-ui/skiper101";
import { TextRoll } from "@/components/ui/skiper-ui/skiper58";
import { about } from "@/data/about";
import { cn } from "@/lib/utils";

const TOP_BAR_ROUTES = [
  { label: "Experience", fullLabel: "Experience", href: "/#experience-section" },
  { label: "Projects", fullLabel: "Projects", href: "/projects" },
  { label: "About", fullLabel: "About", href: "/about" },
  { label: "Skills", fullLabel: "Skills", href: "/#skills" },
] as const;

const ISLAND_ROUTES = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/#experience-section" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/#skills" },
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
  if (pathname.startsWith("/projects")) return "Projects";
  if (pathname.startsWith("/about")) return "About";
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
  const reduceMotion = useReducedMotion();
  const emailIconRef = useRef<MessageCircleIconHandle>(null);
  const botIconRef = useRef<BotMessageSquareHandle>(null);
  const iconButtonClass = cn(
    "inline-flex items-center justify-center transition-[color,background-color,border-color,transform] duration-150 hover:bg-accent active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
    bordered
      ? "size-9 rounded-full border border-border bg-card/85 text-foreground backdrop-blur-sm hover:border-foreground/25"
      : "size-8 rounded-md text-muted-foreground hover:text-foreground",
  );

  return (
    <motion.div
      layout={!reduceMotion}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 320, damping: 32, mass: 0.95 }
      }
      className={cn(
        "flex items-center gap-1.5",
        vertical ? "flex-col" : "flex-row",
      )}
    >
      <Magnetic layout>
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={`mailto:${about.social.email}`}
              aria-label="Connect with email"
              onMouseEnter={() => {
                if (!reduceMotion) emailIconRef.current?.startAnimation();
              }}
              onMouseLeave={() => emailIconRef.current?.stopAnimation()}
              onFocus={() => {
                if (!reduceMotion) emailIconRef.current?.startAnimation();
              }}
              onBlur={() => emailIconRef.current?.stopAnimation()}
              className={iconButtonClass}
            >
              <MessageCircleIcon
                ref={emailIconRef}
                size={16}
                className="inline-flex items-center justify-center"
                aria-hidden="true"
              />
            </a>
          </TooltipTrigger>
          <TooltipContent side={vertical ? "right" : "bottom"}>
            Connect with email
          </TooltipContent>
        </Tooltip>
      </Magnetic>
      <Magnetic layout>
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              type="button"
              onClick={toggleAgentMode}
              aria-pressed={agentMode}
              aria-label={
                agentMode ? "Exit agent mode" : "Agent mode for AI agent"
              }
              onMouseEnter={() => {
                if (!reduceMotion) botIconRef.current?.startAnimation();
              }}
              onMouseLeave={() => botIconRef.current?.stopAnimation()}
              onFocus={() => {
                if (!reduceMotion) botIconRef.current?.startAnimation();
              }}
              onBlur={() => botIconRef.current?.stopAnimation()}
              className={cn(
                iconButtonClass,
                agentMode &&
                  (bordered
                    ? "border-primary bg-muted text-foreground ring-1 ring-primary"
                    : "bg-muted text-foreground"),
              )}
            >
              <BotMessageSquareIcon
                ref={botIconRef}
                size={16}
                className="inline-flex items-center justify-center"
                aria-hidden="true"
              />
            </button>
          </TooltipTrigger>
          <TooltipContent side={vertical ? "right" : "bottom"}>
            {agentMode ? "Exit agent mode" : "Agent mode for AI agent"}
          </TooltipContent>
        </Tooltip>
      </Magnetic>
      <Magnetic layout>
        <ThemeToggle
          bordered={bordered}
          tooltipSide={vertical ? "right" : "bottom"}
        />
      </Magnetic>
    </motion.div>
  );
}

export const Header = () => {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [islandExpanded, setIslandExpanded] = useState(false);
  const [scrollSection, setScrollSection] = useState("Home");
  const [hoveredRoute, setHoveredRoute] = useState<string | null>(null);
  const routePillId = useId();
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
    const hash = window.location.hash.slice(1);
    if (!hash) return;

    const frame = requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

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
              const isSectionLink = route.href.startsWith("/#");
              const isActive = isSectionLink
                ? pathname === "/" && activeLabel === route.label
                : pathname.startsWith(route.href);
              return (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className={cn(
                      "inline-flex items-center whitespace-nowrap rounded-md px-2 py-1 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "relative font-medium text-foreground after:absolute after:inset-x-2 after:bottom-0.5 after:h-px after:bg-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <TextRoll center>{route.label}</TextRoll>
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
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -28, scale: 0.85, filter: "blur(6px)" }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
            }
            exit={
              reduceMotion
                ? { opacity: 0, transition: { duration: 0.12 } }
                : {
                    opacity: 0,
                    y: -24,
                    scale: 0.85,
                    filter: "blur(6px)",
                    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.15 }
                : { type: "spring", stiffness: 320, damping: 28, mass: 0.85 }
            }
            style={{ transformOrigin: "top center" }}
            className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
          >
            <div
              ref={islandContainerRef}
              className="pointer-events-auto flex items-center gap-2"
            >
              <DynamicIsland
                view={islandExpanded ? "expanded" : null}
                compact={
                  <button
                    ref={islandTriggerRef}
                    type="button"
                    onClick={() => setIslandExpanded(true)}
                    aria-expanded={islandExpanded}
                    aria-label={`Open navigation menu (current: ${activeLabel})`}
                    className="flex items-center gap-3.5 text-[15px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full"
                  >
                    <span className="flex items-center gap-2.5">
                      <MyAvatar asLink={false} className="size-7 rounded-lg" />
                      <span className="whitespace-nowrap font-medium text-foreground">
                        {about.name}
                      </span>
                    </span>
                    <span
                      className="h-4 w-px shrink-0 bg-border"
                      aria-hidden="true"
                    />
                    <span className="flex items-center gap-2">
                      <span className="whitespace-nowrap text-[13px] text-muted-foreground">
                        {activeLabel}
                      </span>
                      <ChevronsUpDown
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                }
              >
                <DynamicIslandView id="expanded" className="p-4.5">
                  <div className="flex items-start gap-4.5 sm:gap-6">
                    <div className="flex shrink-0 flex-col gap-2.5">
                      <MyAvatar
                        asLink={false}
                        className="size-[98px] rounded-2xl after:rounded-2xl"
                      />
                      <div className="space-y-0.5">
                        <p className="whitespace-nowrap text-base font-semibold tracking-tight text-foreground">
                          {about.name}
                        </p>
                        <p className="whitespace-nowrap text-xs text-muted-foreground">
                          {about.role}
                        </p>
                      </div>
                    </div>

                    <nav aria-label="Island navigation" className="shrink-0">
                      <ul
                        onMouseLeave={() => setHoveredRoute(null)}
                        className="flex flex-col gap-1.5"
                      >
                        {ISLAND_ROUTES.map((route, idx) => {
                          const isSectionLink = route.href.startsWith("/#");
                          const isCurrent =
                            route.href === "/"
                              ? pathname === "/" && activeLabel === "Home"
                              : isSectionLink
                                ? pathname === "/" &&
                                  activeLabel === route.label
                                : pathname.startsWith(route.href) ||
                                  (pathname === "/" &&
                                    activeLabel === route.label);
                          const showPill =
                            hoveredRoute !== null
                              ? hoveredRoute === route.href
                              : isCurrent;

                          return (
                            <li key={route.href}>
                              <Link
                                ref={idx === 0 ? firstMenuLinkRef : undefined}
                                href={route.href}
                                onClick={() => {
                                  setHoveredRoute(null);
                                  setIslandExpanded(false);
                                }}
                                onMouseEnter={() => setHoveredRoute(route.href)}
                                onFocus={() => setHoveredRoute(route.href)}
                                onBlur={() => setHoveredRoute(null)}
                                className={cn(
                                  "relative block whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                  isCurrent ? "font-medium" : "font-normal",
                                  showPill
                                    ? "text-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                                )}
                              >
                                {showPill ? (
                                  <motion.span
                                    layoutId={routePillId}
                                    transition={
                                      reduceMotion
                                        ? { duration: 0 }
                                        : {
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                          }
                                    }
                                    aria-hidden="true"
                                    className="absolute inset-0 rounded-lg bg-muted"
                                  />
                                ) : null}
                                <span className="relative z-10 flex items-center justify-between gap-4">
                                  <TextRoll
                                    center
                                    hovered={hoveredRoute === route.href}
                                  >
                                    {route.label}
                                  </TextRoll>
                                  {isCurrent ? (
                                    <Check
                                      className="size-3.5 shrink-0 text-muted-foreground"
                                      aria-hidden="true"
                                    />
                                  ) : null}
                                </span>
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
