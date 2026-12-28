import type { ContributionDay, WeekData } from "./types";

export const MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const WEEKDAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function parseUTC(dateStr: string): Date | null {
  if (!dateStr) return null;
  const iso = /^\d{4}-\d{2}-\d{2}$/.test(dateStr)
    ? `${dateStr}T00:00:00Z`
    : dateStr;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDayLabel(dateStr: string): string {
  const d = parseUTC(dateStr);
  if (!d) return "No data";
  return `${d.getUTCDate()} ${MONTH_SHORT[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function formatRangeShort(startStr: string, endStr: string): string {
  const start = parseUTC(startStr);
  const end = parseUTC(endStr);
  if (!start || !end) return `${startStr} – ${endStr}`;
  const sm = MONTH_SHORT[start.getUTCMonth()];
  const em = MONTH_SHORT[end.getUTCMonth()];
  const sd = start.getUTCDate();
  const ed = end.getUTCDate();
  return sm === em ? `${sm} ${sd} – ${ed}` : `${sm} ${sd} – ${em} ${ed}`;
}

export function formatRangeLong(startStr: string, endStr: string): string {
  const start = parseUTC(startStr);
  const end = parseUTC(endStr);
  if (!start || !end) return `${startStr} – ${endStr}`;
  const s = `${MONTH_SHORT[start.getUTCMonth()]} ${start.getUTCDate()}, ${start.getUTCFullYear()}`;
  const e = `${MONTH_SHORT[end.getUTCMonth()]} ${end.getUTCDate()}, ${end.getUTCFullYear()}`;
  return `${s} – ${e}`;
}

export function calendarCells(days: readonly ContributionDay[]) {
  if (!days.length) return [];
  const start = Date.parse(`${days[0].date}T00:00:00Z`);
  const offset = new Date(start).getUTCDay();
  return days.map(({ date, count }, i) => {
    const slot =
      Math.round((Date.parse(`${date}T00:00:00Z`) - start) / 86_400_000) +
      offset;
    return { date, count, i, row: slot % 7, col: Math.floor(slot / 7) };
  });
}

export function buildWeeksData(days: readonly ContributionDay[]): WeekData[] {
  const buckets: ContributionDay[][] = [];
  for (const { date, count, row, col } of calendarCells(days)) {
    buckets[col] ??= Array.from({ length: 7 }, () => ({ date: "", count: 0 }));
    buckets[col][row] = { date, count };
  }

  return buckets.filter(Boolean).map((weekDays, idx) => {
    const firstDate = weekDays.find((d) => d.date)?.date ?? "";
    const lastDate =
      [...weekDays].reverse().find((d) => d.date)?.date ?? firstDate;

    return {
      weekNumber: idx + 1,
      rangeShort: firstDate
        ? formatRangeShort(firstDate, lastDate)
        : `Week ${idx + 1}`,
      rangeLong: firstDate
        ? formatRangeLong(firstDate, lastDate)
        : `Week ${idx + 1}`,
      commits: weekDays.reduce((sum, d) => sum + d.count, 0),
      activeDays: weekDays.filter((d) => d.count > 0).length,
      days: weekDays,
    };
  });
}
