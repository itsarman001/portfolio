export interface ParsedContributionDay {
  date: string;
  count: number;
}

// GitHub publishes weekday rows. Match each cell to its exact count by ID,
// then sort by date. data-level is a color bin, never a contribution count.
export function parseGithubCalendar(html: string): ParsedContributionDay[] {
  const counts = new Map<string, number>();

  for (const [, id, value] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+)\s+contributions?\b/gi,
  )) {
    counts.set(
      id,
      value.toLowerCase() === "no" ? 0 : Number(value.replaceAll(",", "")),
    );
  }

  const days = new Map<string, number>();
  for (const [tag] of html.matchAll(
    /<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g,
  )) {
    const dateMatch = tag.match(/data-date="([^"]+)"/);
    if (!dateMatch) continue;
    const date = dateMatch[1];
    const explicit = tag.match(/data-count="(\d+)"/)?.[1];
    const id = tag.match(/\bid="([^"]+)"/)?.[1] ?? "";
    const count = explicit === undefined ? counts.get(id) : Number(explicit);
    if (count === undefined) {
      throw new Error(`Missing GitHub contribution count for ${date}`);
    }
    days.set(date, count);
  }

  if (days.size === 0) {
    throw new Error("No GitHub contribution cells found");
  }

  return Array.from(days, ([date, count]) => ({ date, count })).sort((a, b) =>
    a.date.localeCompare(b.date),
  );
}
