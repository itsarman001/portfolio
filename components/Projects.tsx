"use client";

import { useEffect, useState, ViewTransition } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChevronRight,
  FolderGit2,
  LayoutGrid,
  List,
  Star,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { StickyNote } from "@/components/desk/DeskAccents";
import { projects, type ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

const PREVIEW_BADGES = ["Overview", "Features", "Stack"] as const;

function ProjectPreviewSlide({
  project,
  slideIndex,
}: {
  project: ProjectItem;
  slideIndex: number;
}) {
  const hasImages = project.images.length > 0;

  if (hasImages) {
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

  const label = PREVIEW_BADGES[slideIndex % PREVIEW_BADGES.length];

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-muted/60 px-4 text-center">
      <span className="font-mono text-xs font-medium text-foreground">
        {project.name}
      </span>
      <span className="font-mono text-[11px] text-muted-foreground">
        {project.type} · {label}
      </span>
    </div>
  );
}

function GridProjectCard({ project }: { project: ProjectItem }) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const slideCount = Math.max(project.images.length, PREVIEW_BADGES.length);

  useEffect(() => {
    if (!hovered || reduceMotion || slideCount <= 1) return;

    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideCount);
    }, 1200);

    return () => window.clearInterval(id);
  }, [hovered, reduceMotion, slideCount]);

  const advanceSlide = () => {
    setSlideIndex((prev) => (prev + 1) % slideCount);
  };

  return (
    <ViewTransition name={`project-${project.id}`}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setSlideIndex(0);
        }}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="desk-card group relative rounded-xl border border-border bg-card p-3 transition-colors dark:hover:border-foreground/30"
      >
        <Link
          href={`/projects/${project.id}`}
          className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slideIndex}
                initial={reduceMotion ? false : { opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0.4 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
                className="h-full w-full"
              >
                <ProjectPreviewSlide
                  project={project}
                  slideIndex={slideIndex}
                />
              </motion.div>
            </AnimatePresence>

            <span
              aria-hidden="true"
              className="absolute right-2.5 top-2.5 flex size-7 items-center justify-center rounded-full border border-border bg-background/90 text-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
              <ArrowUpRight className="size-3.5" />
            </span>
          </div>

          <div className="mt-3 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-heading text-base font-semibold tracking-tight text-foreground dark:font-sans dark:font-medium dark:tracking-normal">
                {project.name}
                {project.status ? (
                  <span className="ml-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {project.status}
                  </span>
                ) : null}
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                {project.description}
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground">
              <Star
                className={cn(
                  "size-3.5 transition-colors",
                  hovered ? "fill-current text-foreground" : "",
                )}
                aria-hidden="true"
              />
              {project.stars !== null ? project.stars : "—"}
            </span>
          </div>
        </Link>

        {slideCount > 1 ? (
          <button
            type="button"
            onClick={advanceSlide}
            aria-label={`Next preview slide for ${project.name} (${slideIndex + 1} of ${slideCount})`}
            className="absolute bottom-[4.75rem] right-5 z-10 flex size-7 items-center justify-center rounded-full border border-border bg-background/90 text-foreground shadow-xs transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          >
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </ViewTransition>
  );
}

function ListProjectRow({ project }: { project: ProjectItem }) {
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <ViewTransition name={`project-${project.id}`}>
      <Link
        href={`/projects/${project.id}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="desk-card group block rounded-xl border border-border bg-card p-4 transition-colors dark:hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground">
              <FolderGit2 className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-heading text-base font-semibold tracking-tight text-foreground dark:font-sans dark:font-medium dark:tracking-normal">
                {project.name}
                {project.status ? (
                  <span className="ml-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {project.status}
                  </span>
                ) : null}
              </h3>
              <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">
                {project.description}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Star
                className={cn(
                  "size-3.5 transition-colors",
                  hovered ? "fill-current text-foreground" : "",
                )}
                aria-hidden="true"
              />
              {project.stars !== null ? project.stars : "—"}
            </span>
            <ArrowUpRight
              className="size-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
              aria-hidden="true"
            />
          </div>
        </div>

        <AnimatePresence>
          {hovered ? (
            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, height: 0 }
              }
              animate={{ opacity: 1, height: "auto" }}
              exit={
                reduceMotion
                  ? { opacity: 0, transition: { duration: 0 } }
                  : { opacity: 0, height: 0 }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
              }
              className="overflow-hidden"
            >
              <div className="mt-4 flex items-center justify-center gap-3 pb-2 pt-3">
                {[0, 1, 2].map((cardIdx) => {
                  const rotate =
                    cardIdx === 0 ? -6 : cardIdx === 2 ? 6 : 0;
                  return (
                    <motion.div
                      key={cardIdx}
                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, rotate: 0, y: 8 }
                      }
                      animate={{
                        opacity: 1,
                        rotate: reduceMotion ? 0 : rotate,
                        y: 0,
                      }}
                      transition={
                        reduceMotion ? { duration: 0 } : { duration: 0.24 }
                      }
                      className="h-24 w-36 overflow-hidden rounded-lg border border-border bg-background shadow-md"
                    >
                      <ProjectPreviewSlide
                        project={project}
                        slideIndex={cardIdx}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Link>
    </ViewTransition>
  );
}

export const Projects = () => {
  const [mode, setMode] = useState<"grid" | "list">("grid");
  const visibleProjects = projects.filter((project) => project.show);

  return (
    <section id="projects-section" className="py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <SectionHeading>projects.</SectionHeading>
          <StickyNote tilt="right" className="hidden sm:inline-flex">
            click for notes
          </StickyNote>
        </div>

        <div
          role="group"
          aria-label="Project layout toggle"
          className="desk-card-static inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1"
        >
          <button
            type="button"
            onClick={() => setMode("grid")}
            aria-pressed={mode === "grid"}
            aria-label="Grid view"
            className={cn(
              "desk-btn-press group inline-flex size-7 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              mode === "grid"
                ? "bg-primary text-primary-foreground dark:bg-background dark:text-foreground dark:shadow-xs"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <LayoutGrid
              className="size-4 transition-transform duration-200 group-hover:rotate-90"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setMode("list")}
            aria-pressed={mode === "list"}
            aria-label="List view"
            className={cn(
              "desk-btn-press group inline-flex size-7 items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              mode === "list"
                ? "bg-primary text-primary-foreground dark:bg-background dark:text-foreground dark:shadow-xs"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <List
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {mode === "grid" ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {visibleProjects.map((project) => (
            <GridProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {visibleProjects.map((project) => (
            <ListProjectRow key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
};
