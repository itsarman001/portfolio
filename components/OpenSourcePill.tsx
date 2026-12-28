"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, ChevronsUpDown, Star } from "lucide-react";
import { TextRoll } from "@/components/ui/skiper-ui/skiper58";
import type { RepoStarMap } from "@/lib/github";
import { cn } from "@/lib/utils";

interface OpenSourcePillProps {
  repos: readonly string[];
  githubBaseUrl: string;
  starCounts: RepoStarMap;
}

const CYCLE_INTERVAL_MS = 3000;

function formatStarCount(count: number): string {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}k`;
  }
  return String(count);
}

export function OpenSourcePill({
  repos,
  githubBaseUrl,
  starCounts,
}: OpenSourcePillProps) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hoveredRepo, setHoveredRepo] = useState<string | null>(null);
  const containerRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pillId = useId();

  useEffect(() => {
    if (reduceMotion || menuOpen || paused || repos.length <= 1) return;

    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % repos.length);
    }, CYCLE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [reduceMotion, menuOpen, paused, repos.length]);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setHoveredRepo(null);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
        setHoveredRepo(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [menuOpen]);

  const activeRepo = repos[index] ?? repos[0];
  const activeStars = starCounts[activeRepo] ?? null;
  const baseUrl = githubBaseUrl.replace(/\/$/, "");

  return (
    <span
      ref={containerRef}
      className="relative inline-flex max-w-full items-center align-middle"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Active chip stack */}
      <motion.span
        layout
        transition={
          reduceMotion
            ? { duration: 0 }
            : { layout: { type: "spring", stiffness: 380, damping: 32 } }
        }
        className="relative inline-flex max-w-full items-center"
      >
        {/* Stacked back chips */}
        <motion.span
          layout
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-y-[5px] scale-[0.92] rounded-full border border-border/60 bg-card/60 dark:border-border/50"
        />
        <motion.span
          layout
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 translate-y-[2.5px] scale-[0.96] rounded-full border border-border/80 bg-card/85 dark:border-border/75"
        />

        {/* Active front chip */}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={activeRepo}
            layout
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }
            }
            animate={
              reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.96 }
            }
            transition={
              reduceMotion
                ? { duration: 0.12 }
                : {
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                    layout: { type: "spring", stiffness: 380, damping: 32 },
                  }
            }
            className="desk-chip desk-btn-press relative z-10 inline-flex max-w-full items-stretch overflow-hidden rounded-full border border-border bg-card font-mono text-xs leading-tight text-foreground transition-[transform,box-shadow,background-color] duration-150 sm:text-[13px]"
          >
            <a
              href={`${baseUrl}/${activeRepo}`}
              target="_blank"
              rel="noopener noreferrer"
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              aria-label={
                activeStars !== null
                  ? `Open ${activeRepo} on GitHub (${activeStars} stars)`
                  : `Open ${activeRepo} on GitHub`
              }
              className="inline-flex min-w-0 items-center gap-1.5 py-0.5 pl-2.5 pr-1.5 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring dark:hover:bg-muted"
            >
              <span className="truncate">{activeRepo}</span>

              {activeStars !== null ? (
                <span
                  aria-hidden="true"
                  className="inline-flex shrink-0 items-center gap-0.5 text-muted-foreground tabular-nums"
                >
                  <Star className="size-3" />
                  <span>{formatStarCount(activeStars)}</span>
                </span>
              ) : null}
            </a>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Show open-source repositories"
              className="inline-flex shrink-0 cursor-pointer items-center justify-center py-0.5 pl-1 pr-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring dark:hover:bg-muted"
            >
              <ChevronsUpDown className="size-3.5 shrink-0" aria-hidden="true" />
            </button>
          </motion.span>
        </AnimatePresence>
      </motion.span>

      {/* Dropdown with Dynamic Island animation & route hover pill */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            role="menu"
            aria-label="Open-source repositories"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12, scale: 0.9, filter: "blur(6px)" }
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
                    y: -8,
                    scale: 0.92,
                    filter: "blur(6px)",
                    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
                  }
            }
            transition={
              reduceMotion
                ? { duration: 0.15 }
                : { type: "spring", stiffness: 320, damping: 28, mass: 0.85 }
            }
            style={{ transformOrigin: "top left" }}
            className="desk-card-static absolute top-full left-0 z-50 mt-2.5 w-72 max-w-[calc(100vw-2rem)] rounded-2xl border border-border bg-card p-1.5 shadow-lg"
          >
            <ul
              onMouseLeave={() => setHoveredRepo(null)}
              className="flex flex-col gap-0.5"
            >
              {repos.map((repo, idx) => {
                const stars = starCounts[repo] ?? null;
                const isCurrent = idx === index;
                const showPill =
                  hoveredRepo !== null ? hoveredRepo === repo : isCurrent;

                return (
                  <li key={repo} role="none">
                    <a
                      role="menuitem"
                      href={`${baseUrl}/${repo}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        setIndex(idx);
                        setHoveredRepo(null);
                        setMenuOpen(false);
                      }}
                      onMouseEnter={() => setHoveredRepo(repo)}
                      onFocus={() => setHoveredRepo(repo)}
                      onBlur={() => setHoveredRepo(null)}
                      className={cn(
                        "relative flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isCurrent ? "font-medium" : "font-normal",
                        showPill
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {showPill ? (
                        <motion.span
                          layoutId={pillId}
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
                          className="absolute inset-0 rounded-xl bg-muted"
                        />
                      ) : null}

                      <span className="relative z-10 min-w-0 truncate font-mono">
                        <TextRoll center hovered={hoveredRepo === repo}>
                          {repo}
                        </TextRoll>
                      </span>

                      <span className="relative z-10 flex shrink-0 items-center gap-2 text-muted-foreground">
                        {stars !== null ? (
                          <span className="inline-flex items-center gap-0.5 tabular-nums">
                            <Star className="size-3" aria-hidden="true" />
                            {formatStarCount(stars)}
                          </span>
                        ) : null}
                        {isCurrent ? (
                          <Check className="size-3.5" aria-hidden="true" />
                        ) : (
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
