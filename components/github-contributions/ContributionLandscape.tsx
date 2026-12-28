"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { animate } from "motion";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  Undo2,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  buildWeeksData,
  calendarCells,
  formatDayLabel,
  WEEKDAY_SHORT,
} from "./calendar";
import {
  createLandscapeRenderer,
  INITIAL_CAMERA,
  PALETTES,
  type Cells,
} from "./landscapeRenderer";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  contactPair,
  limitZoom,
  nearestTurn,
  pinchAnchor,
} from "./terrainCamera";
import type {
  Camera,
  ContributionDay,
  ContributionPaletteName,
  ContributionViewMode,
} from "./types";

const VIEWS: readonly ContributionViewMode[] = [
  "Terrain",
  "Calendar",
  "Weekly",
];

const PALETTE_LIST: readonly ContributionPaletteName[] = [
  "blue",
  "green",
  "monochrome",
  "amber",
  "rose",
];

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

const describeCell = (cell: Cells[number]) =>
  `${WEEKDAY_SHORT[cell.row]}, ${formatDayLabel(cell.date)} · ${cell.count} contribution${cell.count === 1 ? "" : "s"}`;

interface ContributionLandscapeProps {
  username: string;
  contributions: ContributionDay[];
  totalContributions: number;
}

export function ContributionLandscape({
  username,
  contributions,
  totalContributions,
}: ContributionLandscapeProps) {
  const reduceMotion = useReducedMotion();
  const tabPillId = useId();
  const tabsRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<ReturnType<typeof createLandscapeRenderer>>(
    undefined,
  );
  const cameraRef = useRef<Camera>({ ...INITIAL_CAMERA });
  const selectedRef = useRef(0);
  const prevSelectedRef = useRef(0);
  const activeMixRef = useRef(1);
  const pinchingRef = useRef(false);
  const motionClockRef = useRef<ReturnType<typeof animate> | null>(null);
  const focusClockRef = useRef<ReturnType<typeof animate> | null>(null);
  const paletteClockRef = useRef<ReturnType<typeof animate> | null>(null);
  const mountedPaletteRef = useRef(false);
  const dragRef = useRef<{
    x: number;
    angle: number;
    moved: boolean;
    id: number;
  } | null>(null);

  const cells = useMemo(() => calendarCells(contributions), [contributions]);
  const weeks = useMemo(() => buildWeeksData(contributions), [contributions]);

  const peak = useMemo(
    () =>
      cells.reduce(
        (best, cell) => (cell.count >= best.count ? cell : best),
        cells[0] ?? { date: "", count: 0, i: 0, row: 0, col: 0 },
      ),
    [cells],
  );

  const activeDaysCount = useMemo(
    () => cells.filter((c) => c.count > 0).length,
    [cells],
  );

  const [view, setView] = useState<ContributionViewMode>("Terrain");
  const [palette, setPalette] = useState<ContributionPaletteName>("monochrome");
  const [selectedIndex, setSelectedIndex] = useState(() =>
    Math.max(0, peak.i),
  );
  const [angle, setAngle] = useState(INITIAL_CAMERA.angle);
  const [zoom, setZoom] = useState(INITIAL_CAMERA.zoom);
  const [isDark, setIsDark] = useState(false);

  const select = useCallback(
    (next: number) => {
      if (!cells.length) return;
      setSelectedIndex(clamp(next, 0, cells.length - 1));
    },
    [cells.length],
  );

  const draw = useCallback(() => {
    rendererRef.current?.draw(
      cameraRef.current,
      selectedRef.current,
      prevSelectedRef.current,
      activeMixRef.current,
    );
  }, []);

  // Initialize renderer & react to light/dark theme switches on <html>.
  useEffect(() => {
    const node = canvasRef.current;
    if (!node || !cells.length || !weeks.length) return;

    rendererRef.current = createLandscapeRenderer(node, cells, weeks, palette);
    selectedRef.current = clamp(selectedRef.current, 0, cells.length - 1);
    prevSelectedRef.current = selectedRef.current;
    activeMixRef.current = 1;
    setIsDark(document.documentElement.classList.contains("dark"));
    draw();

    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
      rendererRef.current?.syncPalette();
      draw();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      observer.disconnect();
      focusClockRef.current?.stop();
      paletteClockRef.current?.stop();
      motionClockRef.current?.stop();
      rendererRef.current = undefined;
    };
    // Re-init renderer only when contribution dataset changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cells, weeks]);

  // Smoothly cross-fade when switching color palette.
  useEffect(() => {
    const renderer = rendererRef.current;
    if (!renderer) return;
    if (!mountedPaletteRef.current || reduceMotion) {
      mountedPaletteRef.current = true;
      renderer.syncPalette(palette);
      renderer.setPaletteBlend(1);
      draw();
      return;
    }

    paletteClockRef.current?.stop();
    renderer.captureSnapshot();
    renderer.syncPalette(palette);
    renderer.setPaletteBlend(0);
    draw();

    const anim = animate(0, 1, {
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(t) {
        renderer.setPaletteBlend(t);
        draw();
      },
      onComplete() {
        renderer.setPaletteBlend(1);
        draw();
      },
    });
    paletteClockRef.current = anim;
    return () => anim.stop();
  }, [palette, reduceMotion, draw]);

  // Smoothly cross-fade active bar highlight when selection changes.
  useEffect(() => {
    const prev = selectedRef.current;
    selectedRef.current = selectedIndex;
    if (prev === selectedIndex || reduceMotion) {
      prevSelectedRef.current = selectedIndex;
      activeMixRef.current = 1;
      draw();
      return;
    }

    focusClockRef.current?.stop();
    prevSelectedRef.current = prev;
    activeMixRef.current = 0;

    const anim = animate(0, 1, {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(t) {
        activeMixRef.current = t;
        draw();
      },
      onComplete() {
        prevSelectedRef.current = selectedIndex;
        activeMixRef.current = 1;
        draw();
      },
    });
    focusClockRef.current = anim;
    return () => anim.stop();
  }, [selectedIndex, reduceMotion, draw]);

  const isTerrain = view === "Terrain";
  const isWeekly = view === "Weekly";

  // Touch pinch-to-zoom inside Terrain mode.
  useEffect(() => {
    if (!isTerrain) return;
    const node = canvasRef.current;
    if (!node) return;
    let anchor: ReturnType<typeof pinchAnchor> | undefined;

    function start(event: TouchEvent) {
      if (event.targetTouches.length !== 2) return;
      if (event.cancelable) event.preventDefault();
      motionClockRef.current?.stop();
      if (cameraRef.current.terrain !== 1) {
        cameraRef.current.terrain = 1;
        cameraRef.current.weekly = 0;
        draw();
      }
      dragRef.current = null;
      pinchingRef.current = true;
      const [a, b] = event.targetTouches;
      anchor = pinchAnchor(
        contactPair(a, b),
        node!.getBoundingClientRect(),
        cameraRef.current.zoom,
      );
    }

    function move(event: TouchEvent) {
      if (!anchor || event.targetTouches.length !== 2) return;
      if (event.cancelable) event.preventDefault();
      const [a, b] = event.targetTouches;
      const next = anchor(contactPair(a, b));
      cameraRef.current.zoom = next.zoom;
      setZoom(next.zoom);
      draw();
    }

    function end(event: TouchEvent) {
      if (!pinchingRef.current) return;
      if (event.targetTouches.length < 2) anchor = undefined;
      if (event.targetTouches.length === 0) {
        pinchingRef.current = false;
        setZoom(cameraRef.current.zoom);
      }
    }

    const ctl = new AbortController();
    const opts = { passive: false, signal: ctl.signal };
    node.addEventListener("touchstart", start, opts);
    node.addEventListener("touchmove", move, opts);
    node.addEventListener("touchend", end, opts);
    node.addEventListener("touchcancel", end, opts);
    return () => {
      ctl.abort();
      pinchingRef.current = false;
    };
  }, [isTerrain, draw]);

  // Smooth camera morph between Terrain, Calendar, and Weekly modes.
  useEffect(() => {
    if (pinchingRef.current) return;
    const start = { ...cameraRef.current };
    const end: Camera = {
      terrain: Number(isTerrain),
      weekly: Number(isWeekly),
      angle: nearestTurn(isTerrain ? angle : 0, start.angle),
      zoom: isTerrain ? zoom : 1,
    };

    const frame = (t: number) => {
      const current = cameraRef.current;
      for (const key of Object.keys(end) as (keyof Camera)[]) {
        current[key] = start[key] + (end[key] - start[key]) * t;
      }
      draw();
    };

    if (
      reduceMotion ||
      dragRef.current ||
      (Object.keys(end) as (keyof Camera)[]).every(
        (key) => start[key] === end[key],
      )
    ) {
      frame(1);
      return;
    }

    const transition = animate(0, 1, {
      duration:
        start.terrain !== end.terrain || start.weekly !== end.weekly
          ? 0.56
          : 0.27,
      ease: [0.2, 0.75, 0.25, 1],
      onUpdate: frame,
    });
    motionClockRef.current = transition;
    return () => {
      motionClockRef.current = null;
      transition.stop();
    };
  }, [isTerrain, isWeekly, angle, zoom, reduceMotion, draw]);

  if (!cells.length || !weeks.length) return null;

  const activeCell = cells[selectedIndex] ?? cells[0];
  const activeWeek = weeks[activeCell.col] ?? weeks[0];
  const statusText = isWeekly
    ? `${activeWeek.rangeLong} · ${activeWeek.commits} contribution${activeWeek.commits === 1 ? "" : "s"}`
    : describeCell(activeCell);

  const inspect = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const node = e.currentTarget;
    const rect = node.getBoundingClientRect();
    const hitIndex = rendererRef.current?.hit(
      ((e.clientX - rect.left) * node.width) / rect.width,
      ((e.clientY - rect.top) * node.height) / rect.height,
    );
    if (hitIndex === undefined) return;
    if (!isWeekly) select(hitIndex);
    else if (cells[hitIndex].col !== activeCell.col) {
      select(hitIndex + Math.max(0, activeCell.row - cells[hitIndex].row));
    }
  };

  const moveWeek = (step: number) => {
    const target = clamp(activeCell.col + step, 0, weeks.length - 1);
    const days = weeks[target].days;
    const day = days[activeCell.row].date
      ? days[activeCell.row]
      : days.find((d) => d.date);
    if (!day) return;
    const idx = cells.findIndex((c) => c.date === day.date);
    if (idx !== -1) select(idx);
  };

  const activeSwatchColors = isDark
    ? PALETTES[palette].dark
    : PALETTES[palette].light;

  const iconBtnClass =
    "inline-flex size-7 cursor-pointer items-center justify-center rounded-md border border-border/70 bg-card text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div className="space-y-4">
      {/* Contributions headline & meta row + mode tabs */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-4xl">
            {totalContributions.toLocaleString("en-US")} contributions
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            {formatDayLabel(cells[0].date)} –{" "}
            {formatDayLabel(cells[cells.length - 1].date)} ·{" "}
            <span className="tabular-nums">{activeDaysCount} active days</span>{" "}
            ·{" "}
            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-medium text-foreground underline decoration-dotted decoration-zinc-400 underline-offset-4 transition-colors hover:decoration-foreground dark:decoration-zinc-600"
            >
              @{username}
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </p>
        </div>

        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Contribution view"
          className="inline-flex items-center gap-0.5 rounded-lg bg-muted/60 p-1 ring-1 ring-zinc-200/60 dark:ring-zinc-800"
        >
          {VIEWS.map((label, i) => {
            const selected = view === label;
            return (
              <button
                key={label}
                type="button"
                role="tab"
                id={`contrib-tab-${label}`}
                aria-controls="contrib-panel"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setView(label)}
                onKeyDown={(e) => {
                  const map: Record<string, number> = {
                    ArrowRight: (i + 1) % VIEWS.length,
                    ArrowLeft: (i + VIEWS.length - 1) % VIEWS.length,
                    Home: 0,
                    End: VIEWS.length - 1,
                  };
                  if (!(e.key in map)) return;
                  e.preventDefault();
                  const nextIdx = map[e.key];
                  setView(VIEWS[nextIdx]);
                  tabsRef.current?.querySelectorAll("button")[nextIdx]?.focus();
                }}
                className={cn(
                  "relative cursor-pointer rounded-md px-2.5 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selected
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId={tabPillId}
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 460, damping: 34 }
                    }
                    aria-hidden="true"
                    className="absolute inset-0 rounded-md bg-background shadow-xs ring-1 ring-zinc-200/60 dark:ring-zinc-700"
                  />
                ) : null}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div
        id="contrib-panel"
        role="tabpanel"
        aria-labelledby={`contrib-tab-${view}`}
        className="space-y-3"
      >
        <div className="overflow-x-auto rounded-xl bg-card/40 py-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:overflow-visible [&::-webkit-scrollbar]:hidden">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH * 2}
            height={CANVAS_HEIGHT * 2}
            role="slider"
            tabIndex={0}
            aria-label={
              isWeekly ? "GitHub contribution week" : "GitHub contribution date"
            }
            aria-valuemin={1}
            aria-valuemax={isWeekly ? weeks.length : cells.length}
            aria-valuenow={1 + (isWeekly ? activeCell.col : selectedIndex)}
            aria-valuetext={statusText}
            onPointerDown={(e) => {
              if (
                !isTerrain ||
                e.button !== 0 ||
                !e.isPrimary ||
                e.pointerType === "touch"
              ) {
                return;
              }
              e.currentTarget.setPointerCapture(e.pointerId);
              dragRef.current = {
                x: e.clientX,
                angle: cameraRef.current.angle,
                moved: false,
                id: e.pointerId,
              };
            }}
            onLostPointerCapture={() => {
              dragRef.current = null;
            }}
            onPointerUp={(e) => {
              if (!dragRef.current?.moved && !pinchingRef.current && e.isPrimary) {
                inspect(e);
              }
              dragRef.current = null;
            }}
            onPointerMove={(e) => {
              const d = dragRef.current;
              if (d && d.id === e.pointerId) {
                const delta = e.clientX - d.x;
                if (Math.abs(delta) > 3) d.moved = true;
                if (d.moved) setAngle(d.angle + delta * 0.32);
              } else if (e.pointerType === "mouse" && !e.buttons) {
                inspect(e);
              }
            }}
            onKeyDown={(e) => {
              if (e.altKey || e.metaKey || e.ctrlKey) return;
              if (isTerrain && ["-", "+", "=", "0", "[", "]"].includes(e.key)) {
                e.preventDefault();
                if (e.key === "0") {
                  setAngle(INITIAL_CAMERA.angle);
                  setZoom(1);
                } else if (e.key === "[" || e.key === "]") {
                  setAngle((prev) => prev + (e.key === "[" ? -15 : 15));
                } else {
                  setZoom((prev) =>
                    limitZoom(prev + (e.key === "-" ? -0.25 : 0.25)),
                  );
                }
                return;
              }
              const steps: Record<string, number> = {
                ArrowRight: 7,
                ArrowLeft: -7,
                ArrowUp: -1,
                ArrowDown: 1,
                Home: -selectedIndex,
                End: cells.length,
              };
              if (e.key in steps) {
                e.preventDefault();
                if (isWeekly && e.key.startsWith("Arrow")) {
                  moveWeek(Math.sign(steps[e.key]));
                } else {
                  select(selectedIndex + steps[e.key]);
                }
              }
            }}
            className={cn(
              "block h-auto w-full min-w-[600px] touch-pan-x touch-pan-y select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:rounded-lg sm:min-w-0",
              isTerrain
                ? "cursor-grab active:cursor-grabbing"
                : "cursor-crosshair",
            )}
          />
        </div>

        {/* Inspector + Terrain Camera Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={isWeekly ? "Previous week" : "Previous day"}
              disabled={isWeekly ? activeCell.col === 0 : selectedIndex === 0}
              onClick={() => {
                if (isWeekly) moveWeek(-1);
                else select(selectedIndex - 1);
              }}
              className={iconBtnClass}
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
            </button>
            <output className="font-mono text-xs text-muted-foreground tabular-nums">
              {statusText}
            </output>
            <button
              type="button"
              aria-label={isWeekly ? "Next week" : "Next day"}
              disabled={
                isWeekly
                  ? activeCell.col === weeks.length - 1
                  : selectedIndex === cells.length - 1
              }
              onClick={() => {
                if (isWeekly) moveWeek(1);
                else select(selectedIndex + 1);
              }}
              className={iconBtnClass}
            >
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          {isTerrain ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Rotate left"
                onClick={() => setAngle((prev) => prev - 15)}
                className={iconBtnClass}
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Rotate right"
                onClick={() => setAngle((prev) => prev + 15)}
                className={iconBtnClass}
              >
                <RotateCw className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Zoom out"
                disabled={zoom <= 1}
                onClick={() => setZoom((prev) => limitZoom(prev - 0.25))}
                className={iconBtnClass}
              >
                <Minus className="size-3.5" aria-hidden="true" />
              </button>
              <span className="w-[4.5ch] text-center font-mono text-[11px] text-muted-foreground tabular-nums">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={zoom >= 2.5}
                onClick={() => setZoom((prev) => limitZoom(prev + 0.25))}
                className={iconBtnClass}
              >
                <Plus className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Reset camera"
                disabled={angle === INITIAL_CAMERA.angle && zoom === 1}
                onClick={() => {
                  setAngle(INITIAL_CAMERA.angle);
                  setZoom(1);
                }}
                className={iconBtnClass}
              >
                <Undo2 className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>

        {/* Palette picker & legend */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1" aria-label="Color palette">
              {PALETTE_LIST.map((name) => {
                const preset = PALETTES[name];
                const swatch = isDark ? preset.dark[3] : preset.light[3];
                const active = palette === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setPalette(name)}
                    aria-label={`${preset.label} palette`}
                    aria-pressed={active}
                    title={preset.label}
                    className={cn(
                      "grid size-5 cursor-pointer place-items-center rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "ring-1.5 ring-foreground ring-offset-1 ring-offset-background"
                        : "opacity-65 hover:opacity-100",
                    )}
                  >
                    <span
                      className="size-3 rounded-full"
                      style={{ backgroundColor: swatch }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
              <span>Less</span>
              {activeSwatchColors.map((color, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="size-2.5 rounded-[2px]"
                  style={{ backgroundColor: color }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
