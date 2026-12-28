export const CANVAS_WIDTH = 1120;
export const CANVAS_HEIGHT = 292;

export function limitZoom(zoom: number): number {
  return Math.max(1, Math.min(2.5, zoom));
}

// Keep yaw continuous across north, including when returning from another view.
export function nearestTurn(target: number, from: number): number {
  return target + 360 * Math.round((from - target) / 360);
}

export function projection(angle: number, p: number, columns: number) {
  const yaw = (angle * Math.PI) / 180;
  const sin = Math.sin(yaw);
  const cos = Math.cos(yaw);

  // Project both ground axes around the grid center. Compress depth so
  // the long edge fits vertically when looking down the week axis.
  const dx = 22 * sin * p;
  const slope = -2.12 * sin * p;
  const dy = 19 * (1 - p) + 15 * cos * p;
  const pitch = ((CANVAS_WIDTH - 64) / Math.max(1, columns)) * (1 - p + cos * p);
  const x0 = 46 + (CANVAS_WIDTH - 64 - columns * pitch - 7 * dx) / 2;
  const y0 = 70 + 114 * p - (slope * columns + 7 * dy - 133 * (1 - p)) / 2;

  return { dx, slope, dy, pitch, x0, y0 };
}

type Point = { clientX: number; clientY: number };

export function contactPair(a: Point, b: Point) {
  const dx = b.clientX - a.clientX;
  const dy = b.clientY - a.clientY;
  return {
    x: (a.clientX + b.clientX) / 2,
    y: (a.clientY + b.clientY) / 2,
    distance: Math.max(1, Math.hypot(dx, dy)),
  };
}

export function pinchAnchor(
  pair: ReturnType<typeof contactPair>,
  rect: DOMRect,
  zoom: number,
) {
  const u = (pair.x - rect.left) / Math.max(1, rect.width);
  const v = (pair.y - rect.top) / Math.max(1, rect.height);
  return (next: ReturnType<typeof contactPair>) => ({
    zoom: limitZoom((zoom * next.distance) / pair.distance),
    u,
    v,
    x: next.x,
    y: next.y,
  });
}
