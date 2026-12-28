"use client";

import { useEffect, useId, useState, ViewTransition } from "react";
import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Boxes,
  Layers,
  Radio,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import { ScreenshotLightbox } from "@/components/ScreenshotLightbox";
import { TextLink } from "@/components/TextLink";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { projects, type ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const PREVIEW_SLIDES = ["Overview", "Highlights", "Stack"] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const SLIDE_INTERVAL_MS = 1850;

const PROJECT_ACCENTS: Record<string, string> = {
  crewbase: "#0d9488",
  krafon: "#4f6ef7",
  commitopia: "#2f855a",
  "9xm-morning": "#e07a3b",
};

const SLIDE_VARIANTS = {
  enter: (direction: number) => ({
    y: direction >= 0 ? "100%" : "-100%",
    opacity: 0.35,
  }),
  center: {
    y: "0%",
    opacity: 1,
  },
  exit: (direction: number) => ({
    y: direction >= 0 ? "-100%" : "100%",
    opacity: 0.35,
  }),
};

const PARALLAX_VARIANTS = {
  enter: (direction: number) => ({
    y: direction >= 0 ? "12%" : "-12%",
  }),
  center: {
    y: "0%",
  },
  exit: (direction: number) => ({
    y: direction >= 0 ? "-12%" : "12%",
  }),
};

function ProjectGlyph({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "crewbase":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "9xm-morning":
      return <Radio className={className} aria-hidden="true" />;
    case "commitopia":
      return <Boxes className={className} aria-hidden="true" />;
    case "krafon":
      return <Sparkles className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}

function getAccentColor(id: string) {
  return PROJECT_ACCENTS[id] ?? "#64748b";
}

function ListToggleIcon({
  active,
  reduceMotion,
}: {
  active: boolean;
  reduceMotion: boolean | null;
}) {
  const widths = [1, 0.78, 0.92];
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="relative z-10"
    >
      {[2.25, 7.25, 12.25].map((y, idx) => (
        <motion.rect
          key={y}
          x="1"
          y={y}
          width="14"
          height="1.6"
          rx="0.8"
          fill="currentColor"
          initial={false}
          animate={{ scaleX: active ? widths[idx] : 1 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 420,
                  damping: 30,
                  delay: active ? idx * 0.04 : 0,
                }
          }
          style={{ transformOrigin: "1px center" }}
        />
      ))}
    </svg>
  );
}

function GridToggleIcon({
  active,
  reduceMotion,
}: {
  active: boolean;
  reduceMotion: boolean | null;
}) {
  return (
    <motion.svg
      width="15"
      height="15"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      initial={false}
      animate={{ rotate: active ? 0 : -12, scale: active ? 1 : 0.94 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 400, damping: 28 }
      }
      className="relative z-10"
    >
      <rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" />
      <rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" />
      <rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" />
    </motion.svg>
  );
}

function StarCount({
  stars,
  hovered,
}: {
  stars: number;
  hovered: boolean;
}) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground tabular-nums">
      <Star
        className={cn(
          "size-3.5 transition-colors duration-200",
          hovered ? "fill-amber-400 text-amber-400" : "",
        )}
        aria-hidden="true"
      />
      <span className="sr-only">{stars} stars</span>
      <span aria-hidden="true" className="inline-flex items-center">
        <NumberFlow value={stars} />
      </span>
    </span>
  );
}

function ProjectPreviewSlide({
  project,
  slideIndex,
  compact = false,
}: {
  project: ProjectItem;
  slideIndex: number;
  compact?: boolean;
}) {
  if (project.images.length > 0) {
    const src = project.images[slideIndex % project.images.length];
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={src}
        alt={`${project.name} preview ${slideIndex + 1}`}
        className="h-full w-full object-cover"
      />
    );
  }

  const accent = getAccentColor(project.id);
  const bgStyle = {
    backgroundColor: `color-mix(in oklab, ${accent} 13%, var(--card))`,
  };
  const variant = slideIndex % PREVIEW_SLIDES.length;

  if (variant === 0) {
    return (
      <div
        style={bgStyle}
        className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 text-center"
      >
        <span
          className={cn(
            "grid place-items-center rounded-2xl bg-background/95 text-foreground ring-1 ring-zinc-200/70 shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none dark:ring-zinc-700/80",
            compact ? "size-9 rounded-xl" : "size-13",
          )}
        >
          <ProjectGlyph
            id={project.id}
            className={compact ? "size-4" : "size-6"}
          />
        </span>
        {!compact ? (
          <span className="font-mono text-[11px] tracking-tight text-muted-foreground">
            {project.year} · {project.type}
          </span>
        ) : null}
      </div>
    );
  }

  if (variant === 1) {
    const items = project.features.slice(0, compact ? 1 : 2);
    return (
      <div
        style={bgStyle}
        className={cn(
          "flex h-full w-full flex-col justify-center",
          compact ? "gap-1.5 px-3 py-2" : "gap-2 px-5 py-4",
        )}
      >
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          Highlights
        </span>
        <ul className="space-y-1.5">
          {items.map((feature) => (
            <li
              key={feature}
              className={cn(
                "flex items-start gap-2 text-foreground/90",
                compact ? "text-[10px] leading-snug" : "text-xs leading-snug",
              )}
            >
              <span
                aria-hidden="true"
                className="mt-1.5 size-1 shrink-0 rounded-full"
                style={{ backgroundColor: accent }}
              />
              <span className="line-clamp-2">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const stack = project.technologies.slice(0, compact ? 3 : 6);
  return (
    <div
      style={bgStyle}
      className={cn(
        "flex h-full w-full flex-col justify-center",
        compact ? "gap-1.5 px-3 py-2" : "gap-2.5 px-5 py-4",
      )}
    >
      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        Stack
      </span>
      <div className="flex flex-wrap gap-1.5">
        {stack.map((tech) => (
          <span
            key={tech}
            className={cn(
              "rounded-md bg-background/85 font-mono text-foreground ring-1 ring-zinc-200/70 dark:ring-zinc-700/80",
              compact ? "px-1.5 py-0.5 text-[9px]" : "px-2 py-0.5 text-[11px]",
            )}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function SlideDots({
  count,
  activeIndex,
  projectName,
  onSelect,
}: {
  count: number;
  activeIndex: number;
  projectName: string;
  onSelect: (index: number) => void;
}) {
  return (
    <div
      role="group"
      aria-label={`${projectName} preview slides`}
      className="absolute right-2.5 bottom-2.5 z-10 flex flex-col items-center gap-1 rounded-full bg-background/80 px-1 py-1.5 backdrop-blur-sm ring-1 ring-zinc-200/70 transition-opacity duration-200 dark:ring-zinc-700/70 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
    >
      {Array.from({ length: count }, (_, idx) => {
        const active = idx === activeIndex;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            aria-label={`Show slide ${idx + 1} of ${count} for ${projectName}`}
            aria-current={active ? "true" : undefined}
            className={cn(
              "w-1.5 cursor-pointer rounded-full transition-[height,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
              active
                ? "h-4 bg-foreground/85"
                : "h-1.5 bg-foreground/25 hover:bg-foreground/50",
            )}
          />
        );
      })}
    </div>
  );
}

function GridProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [[slideIndex, direction], setSlide] = useState<[number, number]>([
    0, 1,
  ]);

  const hasImages = project.images.length > 0;
  const slideCount = hasImages ? project.images.length : PREVIEW_SLIDES.length;
  const href = `/projects/${project.id}`;

  useEffect(() => {
    if (!hovered || reduceMotion || slideCount <= 1) return;

    const id = window.setInterval(() => {
      setSlide(([prev]) => [(prev + 1) % slideCount, 1]);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [hovered, reduceMotion, slideCount]);

  const selectSlide = (nextIndex: number) => {
    setSlide(([prev]) => {
      if (nextIndex === prev) return [prev, 0];
      return [nextIndex, nextIndex > prev ? 1 : -1];
    });
  };

  return (
    <ViewTransition name={`project-${project.id}`}>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.36, delay: index * 0.05, ease: EASE_OUT }
        }
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setSlide([0, -1]);
        }}
        onFocus={() => setHovered(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setHovered(false);
            setSlide([0, -1]);
          }
        }}
        className="group space-y-2.5"
      >
        <div className="relative">
          {hasImages ? (
            <ScreenshotLightbox
              src={project.images[slideIndex % project.images.length]}
              alt={project.name}
              priority={index < 2}
            />
          ) : (
            <Link
              href={href}
              className="block w-full rounded-xl transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl ring-1 ring-zinc-200/70 dark:ring-zinc-800">
                <AnimatePresence initial={false} custom={direction}>
                  <motion.div
                    key={slideIndex}
                    custom={direction}
                    variants={reduceMotion ? undefined : SLIDE_VARIANTS}
                    initial={reduceMotion ? { opacity: 0 } : "enter"}
                    animate={reduceMotion ? { opacity: 1 } : "center"}
                    exit={reduceMotion ? { opacity: 0 } : "exit"}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { duration: 0.44, ease: EASE_OUT }
                    }
                    className="absolute inset-0 will-change-transform"
                  >
                    <motion.div
                      custom={direction}
                      variants={reduceMotion ? undefined : PARALLAX_VARIANTS}
                      initial={reduceMotion ? false : "enter"}
                      animate={reduceMotion ? undefined : "center"}
                      exit={reduceMotion ? undefined : "exit"}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.44, ease: EASE_OUT }
                      }
                      className="h-full w-full"
                    >
                      <ProjectPreviewSlide
                        project={project}
                        slideIndex={slideIndex}
                      />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Link>
          )}

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 right-2.5 z-10 flex size-7 -translate-x-0.5 translate-y-0.5 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 backdrop-blur-sm ring-1 ring-zinc-200/70 transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:transition-none dark:ring-zinc-700/70"
          >
            <ArrowUpRight className="size-3.5" />
          </span>

          {slideCount > 1 ? (
            <SlideDots
              count={slideCount}
              activeIndex={slideIndex}
              projectName={project.name}
              onSelect={selectSlide}
            />
          ) : null}
        </div>

        <div className="flex items-start justify-between gap-2 px-0.5">
          <h3 className="font-medium text-foreground">
            <TextLink href={href}>{project.name}</TextLink>
            {project.status ? (
              <span className="ml-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-normal text-muted-foreground">
                {project.status}
              </span>
            ) : null}
          </h3>

          {project.stars !== null ? (
            <StarCount stars={project.stars} hovered={hovered} />
          ) : null}
        </div>

        <div className="relative px-0.5">
          <p className="line-clamp-3 text-sm leading-5 text-pretty text-muted-foreground">
            {project.description}
          </p>
          <span className="absolute right-0.5 bottom-0 inline-flex items-baseline bg-linear-to-l from-background from-75% to-transparent pl-8 text-sm leading-5">
            <span aria-hidden="true" className="mr-1 text-muted-foreground">
              ...
            </span>
            <TextLink
              href={href}
              className="font-medium text-foreground/85 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Read more
              <span className="sr-only"> about {project.name}</span>
            </TextLink>
          </span>
        </div>
      </motion.article>
    </ViewTransition>
  );
}

function ListProjectRow({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const href = `/projects/${project.id}`;

  return (
    <ViewTransition name={`project-${project.id}`}>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 0.32, delay: index * 0.04, ease: EASE_OUT }
        }
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setHovered(false);
          }
        }}
        className="group py-4"
      >
        <Link
          href={href}
          className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h3 className="font-medium text-foreground">
                <span className="underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors duration-150 group-hover:decoration-zinc-900 dark:decoration-zinc-600 dark:group-hover:decoration-zinc-100">
                  {project.name}
                </span>
                {project.status ? (
                  <span className="ml-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] font-normal text-muted-foreground">
                    {project.status}
                  </span>
                ) : null}
              </h3>
              <p
                className={cn(
                  "mt-1 text-sm text-pretty text-muted-foreground",
                  hovered ? "line-clamp-none" : "line-clamp-2",
                )}
              >
                {project.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted-foreground">
              {project.stars !== null ? (
                <StarCount stars={project.stars} hovered={hovered} />
              ) : null}
              <ArrowUpRight
                className="size-4 opacity-0 transition-[opacity,translate] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </div>
          </div>

          <AnimatePresence initial={false}>
            {hovered ? (
              <motion.div
                key="preview"
                initial={reduceMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0 } }
                    : { opacity: 0, height: 0 }
                }
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.26, ease: EASE_OUT }
                }
                className="overflow-hidden"
              >
                <div className="flex items-center justify-center gap-2.5 pt-4 pb-2 sm:gap-3.5">
                  {[0, 1, 2].map((cardIdx) => {
                    const rotate = cardIdx === 0 ? -5 : cardIdx === 2 ? 5 : 0;
                    const lift = cardIdx === 1 ? -4 : 2;
                    return (
                      <motion.div
                        key={cardIdx}
                        initial={
                          reduceMotion
                            ? false
                            : { opacity: 0, rotate: 0, y: 12, scale: 0.96 }
                        }
                        animate={{
                          opacity: 1,
                          rotate: reduceMotion ? 0 : rotate,
                          y: reduceMotion ? 0 : lift,
                          scale: 1,
                        }}
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 360,
                                damping: 28,
                                delay: cardIdx * 0.035,
                              }
                        }
                        className="aspect-video w-36 overflow-hidden rounded-xl bg-background ring-1 ring-zinc-200/70 shadow-sm dark:ring-zinc-800 sm:w-44"
                      >
                        <ProjectPreviewSlide
                          project={project}
                          slideIndex={cardIdx}
                          compact
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </Link>
      </motion.div>
    </ViewTransition>
  );
}

export const Projects = () => {
  const reduceMotion = useReducedMotion();
  const pillId = useId();
  const [mode, setMode] = useState<"grid" | "list">("grid");
  const visibleProjects = projects.filter((project) => project.show);

  return (
    <section id="projects-section" className="py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading>projects.</SectionHeading>

        <div
          role="group"
          aria-label="Project layout toggle"
          className="inline-flex items-center gap-1 rounded-lg bg-muted/60 p-1 ring-1 ring-zinc-200/60 dark:ring-zinc-800"
        >
          {(
            [
              { id: "grid", label: "Grid view" },
              { id: "list", label: "List view" },
            ] as const
          ).map(({ id, label }) => {
            const active = mode === id;
            return (
              <motion.button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                whileTap={reduceMotion ? undefined : { scale: 0.92 }}
                aria-pressed={active}
                aria-label={label}
                className={cn(
                  "relative inline-flex size-7 cursor-pointer items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={pillId}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 460, damping: 34 }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-background shadow-xs ring-1 ring-zinc-200/60 dark:ring-zinc-700"
                  />
                ) : null}
                {id === "grid" ? (
                  <GridToggleIcon active={active} reduceMotion={reduceMotion} />
                ) : (
                  <ListToggleIcon active={active} reduceMotion={reduceMotion} />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {mode === "grid" ? (
          <motion.div
            key="grid"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }
            }
            className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2"
          >
            {visibleProjects.map((project, index) => (
              <GridProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 0.2, ease: EASE_OUT }
            }
            className="mt-4 divide-y divide-zinc-200/70 dark:divide-zinc-800"
          >
            {visibleProjects.map((project, index) => (
              <ListProjectRow
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
