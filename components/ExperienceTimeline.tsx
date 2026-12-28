"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent,
} from "react";
import { useReducedMotion } from "motion/react";
import { ArrowUpRight, Building2 } from "lucide-react";

import { cn } from "@/lib/utils";

export interface ExperienceItem {
  id: string;
  year: number;
  company: {
    name: string;
    formerName?: string;
    website: string;
  };
  role: string;
  employment: {
    type: string;
    location: string;
    startDate: string;
    endDate: string | null;
  };
  summary?: string;
  responsibilities: readonly string[];
  technologies: readonly string[];
}

const NODE_SHIFT_PX = 14;
const HOVER_IN_SEC = 0.18;
const HOVER_OUT_SEC = 0.14;
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type NodePoint = { x: number; y: number };
type RailSpan = { topY: number; botY: number };
type ShiftTrack = {
  from: number;
  to: number;
  elapsed: number;
  duration: number;
};

// Exact cubic-bezier(0.22, 1, 0.36, 1) evaluator matching the portfolio ease-out curve.
function evalSmoothOut(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  let u = t;
  const cx = 3 * 0.22;
  const bx = 3 * (0.36 - 0.22) - cx;
  const ax = 1 - cx - bx;
  for (let i = 0; i < 4; i++) {
    const x = ((ax * u + bx) * u + cx) * u - t;
    const dx = (3 * ax * u + 2 * bx) * u + cx;
    if (Math.abs(dx) < 1e-5) break;
    u = Math.max(0, Math.min(1, u - x / dx));
  }
  const cy = 3;
  const by = -3;
  const ay = 1;
  return ((ay * u + by) * u + cy) * u;
}

function pushSegment(
  cmds: string[],
  ax: number,
  ay: number,
  bx: number,
  by: number,
  preferLowerBend: boolean,
) {
  const dy = by - ay;
  if (Math.abs(bx - ax) < 0.25 || dy <= 0) {
    cmds.push(`L ${bx.toFixed(1)} ${by.toFixed(1)}`);
    return;
  }
  const curveSpan = Math.min(46, dy * 0.62);
  if (preferLowerBend) {
    const sy = by - curveSpan;
    if (sy > ay + 0.5) cmds.push(`L ${ax.toFixed(1)} ${sy.toFixed(1)}`);
    const c1y = sy + curveSpan * 0.54;
    const c2y = by - curveSpan * 0.46;
    cmds.push(
      `C ${ax.toFixed(1)} ${c1y.toFixed(1)}, ${bx.toFixed(1)} ${c2y.toFixed(1)}, ${bx.toFixed(1)} ${by.toFixed(1)}`,
    );
  } else {
    const ey = ay + curveSpan;
    const c1y = ay + curveSpan * 0.46;
    const c2y = ey - curveSpan * 0.54;
    cmds.push(
      `C ${ax.toFixed(1)} ${c1y.toFixed(1)}, ${bx.toFixed(1)} ${c2y.toFixed(1)}, ${bx.toFixed(1)} ${ey.toFixed(1)}`,
    );
    if (by > ey + 0.5) cmds.push(`L ${bx.toFixed(1)} ${by.toFixed(1)}`);
  }
}

function buildRailPath(
  points: NodePoint[],
  shifts: number[],
  span: RailSpan,
): string {
  if (points.length === 0) return "";
  const cmds: string[] = [];
  const { topY, botY } = span;

  cmds.push(`M ${points[0].x.toFixed(1)} ${topY.toFixed(1)}`);
  pushSegment(
    cmds,
    points[0].x,
    topY,
    points[0].x + (shifts[0] ?? 0),
    points[0].y,
    true,
  );

  for (let i = 0; i < points.length - 1; i++) {
    const sa = shifts[i] ?? 0;
    const sb = shifts[i + 1] ?? 0;
    pushSegment(
      cmds,
      points[i].x + sa,
      points[i].y,
      points[i + 1].x + sb,
      points[i + 1].y,
      Math.abs(sb) >= Math.abs(sa),
    );
  }

  const last = points.length - 1;
  pushSegment(
    cmds,
    points[last].x + (shifts[last] ?? 0),
    points[last].y,
    points[last].x,
    botY,
    false,
  );

  return cmds.join(" ");
}

export function ExperienceTimeline({
  items,
}: {
  items: readonly ExperienceItem[];
}) {
  const reduceMotion = useReducedMotion();
  const gradId = useId();
  const totalRows = items.length;

  const listRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const gradRef = useRef<SVGLinearGradientElement>(null);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const basePointsRef = useRef<NodePoint[]>([]);
  const railSpanRef = useRef<RailSpan>({ topY: 0, botY: 200 });
  const shiftsRef = useRef<number[]>(new Array(totalRows).fill(0));
  const tracksRef = useRef<ShiftTrack[]>(
    Array.from({ length: totalRows }, () => ({
      from: 0,
      to: 0,
      elapsed: 1,
      duration: HOVER_IN_SEC,
    })),
  );
  const rafRef = useRef<number>(0);

  const [hoverCapable, setHoverCapable] = useState(false);
  const [activeRow, setActiveRow] = useState<number | null>(null);

  const applyShifts = useCallback(() => {
    const pts = basePointsRef.current;
    if (pathRef.current && pts.length >= 1) {
      const span = railSpanRef.current;
      if (gradRef.current) {
        gradRef.current.setAttribute("y1", span.topY.toFixed(1));
        gradRef.current.setAttribute("y2", span.botY.toFixed(1));
      }
      pathRef.current.setAttribute(
        "d",
        buildRailPath(pts, shiftsRef.current, span),
      );
    }
    rowRefs.current.forEach((rowEl, idx) => {
      if (!rowEl) return;
      rowEl.style.setProperty(
        "--shift",
        `${(shiftsRef.current[idx] ?? 0).toFixed(2)}px`,
      );
    });
  }, []);

  const kickAnimation = useCallback(() => {
    if (rafRef.current) return;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let settled = true;
      for (let i = 0; i < totalRows; i++) {
        const track = tracksRef.current[i];
        if (!track) continue;
        if (reduceMotion) {
          track.elapsed = track.duration;
          shiftsRef.current[i] = track.to;
          continue;
        }
        if (track.elapsed < track.duration) {
          track.elapsed = Math.min(track.duration, track.elapsed + dt);
          const p = evalSmoothOut(track.elapsed / track.duration);
          shiftsRef.current[i] = track.from + (track.to - track.from) * p;
          if (track.elapsed < track.duration) settled = false;
        } else {
          shiftsRef.current[i] = track.to;
        }
      }
      applyShifts();
      if (!settled) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = 0;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  }, [applyShifts, reduceMotion, totalRows]);

  useEffect(() => {
    for (let i = 0; i < totalRows; i++) {
      const nextTarget = activeRow === i ? NODE_SHIFT_PX : 0;
      const track = tracksRef.current[i];
      if (!track || track.to === nextTarget) continue;
      track.from = shiftsRef.current[i] ?? 0;
      track.to = nextTarget;
      track.elapsed = 0;
      track.duration = nextTarget > track.from ? HOVER_IN_SEC : HOVER_OUT_SEC;
    }
    kickAnimation();
  }, [activeRow, kickAnimation, totalRows]);

  const measureNodes = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const listRect = list.getBoundingClientRect();
    const railX =
      parseFloat(getComputedStyle(list).getPropertyValue("--rail")) || 16;
    const nodes = list.querySelectorAll<HTMLElement>("[data-timeline-node]");
    const pts: NodePoint[] = [];

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      pts.push({
        x: railX,
        y: rect.top - listRect.top + rect.height / 2,
      });
    });

    railSpanRef.current = {
      topY: 0,
      botY: list.offsetHeight,
    };
    basePointsRef.current = pts;
    applyShifts();
  }, [applyShifts]);

  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    measureNodes();
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(measureNodes)
        : null;
    ro?.observe(list);
    window.addEventListener("resize", measureNodes);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measureNodes);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [measureNodes, totalRows]);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => {
      setHoverCapable(media.matches);
      if (!media.matches) setActiveRow(null);
    };
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const updateGlow = useCallback(
    (clientX: number, clientY: number, rowEl: HTMLElement) => {
      const rect = rowEl.getBoundingClientRect();
      const relX = (clientX - rect.left) / Math.max(1, rect.width);
      const relY = (clientY - rect.top) / Math.max(1, rect.height);
      rowEl.style.setProperty("--rx", `${(relX * 100).toFixed(1)}%`);
      rowEl.style.setProperty("--ry", `${(relY * 100).toFixed(1)}%`);
    },
    [],
  );

  const handleEnter = useCallback(
    (idx: number, e: PointerEvent<HTMLElement>) => {
      if (!hoverCapable || e.pointerType !== "mouse") return;
      setActiveRow(idx);
      updateGlow(e.clientX, e.clientY, e.currentTarget);
    },
    [hoverCapable, updateGlow],
  );

  const handleMove = useCallback(
    (idx: number, e: PointerEvent<HTMLElement>) => {
      if (!hoverCapable || e.pointerType !== "mouse") return;
      if (activeRow !== idx) setActiveRow(idx);
      updateGlow(e.clientX, e.clientY, e.currentTarget);
    },
    [activeRow, hoverCapable, updateGlow],
  );

  const handleFocus = useCallback(
    (idx: number, e: FocusEvent<HTMLElement>) => {
      if (!hoverCapable || !e.target.matches(":focus-visible")) return;
      setActiveRow(idx);
    },
    [hoverCapable],
  );

  return (
    <div
      ref={listRef}
      data-hovering={activeRow !== null ? "true" : "false"}
      onPointerLeave={() => setActiveRow(null)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setActiveRow(null);
        }
      }}
      className="relative mt-6 [--rail:16px] sm:[--rail:72px]"
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible text-foreground/20"
      >
        <defs>
          <linearGradient
            ref={gradRef}
            id={gradId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2="0"
            y1="0"
            y2="200"
          >
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="12%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="88%" stopColor="currentColor" stopOpacity="1" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          ref={pathRef}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <ol className="relative z-10 space-y-6">
        {items.map((item, idx) => {
          const isActive = activeRow === idx;
          const isDimmed = activeRow !== null && !isActive;
          const isCurrent = item.employment.endDate === null;
          const showYear = idx === 0 || items[idx - 1]?.year !== item.year;

          return (
            <li
              key={item.id}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              data-active={isActive ? "true" : "false"}
              onPointerEnter={(e) => handleEnter(idx, e)}
              onPointerMove={(e) => handleMove(idx, e)}
              onFocus={(e) => handleFocus(idx, e)}
              className="group relative rounded-xl py-5 pr-4 pl-12 sm:pl-[104px]"
            >
              {/* Year aligned with the timeline dot on the left side */}
              {showYear ? (
                <div
                  className={cn(
                    "pointer-events-none absolute top-[26px] left-0 z-10 hidden w-12 text-right font-mono text-sm leading-5 font-medium text-muted-foreground transition-[opacity,filter,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:block",
                    isActive && "text-foreground",
                    isDimmed && "opacity-55 blur-[0.8px]",
                  )}
                >
                  {item.year}
                </div>
              ) : null}

              {/* Dynamic bending timeline node */}
              <span
                aria-hidden="true"
                data-timeline-node=""
                style={{
                  left: "var(--rail)",
                  transform: "translate(calc(-50% + var(--shift, 0px)), -50%)",
                }}
                className="pointer-events-none absolute top-9 z-20 grid size-7 place-items-center"
              >
                <span
                  className={cn(
                    "relative rounded-full shadow-[0_0_0_4px_var(--background)] transition-[transform,opacity,filter,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isCurrent
                      ? "size-2.5 bg-foreground"
                      : "size-2 bg-muted-foreground/75",
                    isDimmed && "bg-muted-foreground/40",
                    isActive &&
                      "scale-[0.28] opacity-0 blur-[2px] duration-180",
                  )}
                />
                <span
                  className={cn(
                    "desk-chip absolute inset-0 grid place-items-center rounded-full border border-border bg-card text-foreground shadow-sm transition-[transform,opacity,filter] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                    isActive
                      ? "scale-100 opacity-100 blur-0 duration-180"
                      : "scale-[0.32] opacity-0 blur-[3px]",
                  )}
                >
                  <Building2 className="size-3.5" />
                </span>
              </span>

              {/* Cursor-following radial glow & subtle hover shadow */}
              <span
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(440px circle at var(--rx, 50%) var(--ry, 50%), color-mix(in oklab, var(--foreground) 7.5%, transparent), transparent 72%)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent, #000 8% 92%, transparent), linear-gradient(180deg, transparent, #000 14% 86%, transparent)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(90deg, transparent, #000 8% 92%, transparent), linear-gradient(180deg, transparent, #000 14% 86%, transparent)",
                  maskComposite: "intersect",
                }}
                className={cn(
                  "pointer-events-none absolute inset-0 rounded-xl shadow-[0_8px_28px_-12px_color-mix(in_oklab,var(--foreground)_14%,transparent)] transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />

              <div
                className={cn(
                  "relative z-10 transition-[opacity,filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  isDimmed && "opacity-55 blur-[0.8px]",
                )}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={item.company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 rounded-sm font-medium text-foreground underline decoration-[var(--sticky)] decoration-2 underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:decoration-primary/60 dark:decoration-1 dark:hover:decoration-primary"
                    >
                      {item.company.name}
                      <ArrowUpRight
                        className="size-3.5 text-muted-foreground transition-[transform,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-foreground motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </a>
                    <span className="rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                      {item.employment.location}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-muted-foreground">
                    {showYear ? (
                      <span className="mr-2 font-medium text-foreground/75 sm:hidden">
                        {item.year}
                      </span>
                    ) : null}
                    {item.employment.startDate} –{" "}
                    {item.employment.endDate ?? "Present"}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {item.role} · {item.employment.type}
                  </p>
                </div>

                {item.summary ? (
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                    {item.summary}
                  </p>
                ) : null}

                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted-foreground">
                  {item.responsibilities.slice(0, 3).map((task) => (
                    <li key={task}>{task}</li>
                  ))}
                </ul>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="desk-chip rounded-md border border-border bg-card px-2 py-0.5 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
