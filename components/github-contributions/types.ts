export interface ContributionDay {
  date: string;
  count: number;
}

export interface WeekData {
  weekNumber: number;
  rangeShort: string;
  rangeLong: string;
  commits: number;
  activeDays: number;
  days: ContributionDay[];
}

export type ContributionViewMode = "Terrain" | "Calendar" | "Weekly";

export type ContributionPaletteName =
  | "green"
  | "blue"
  | "monochrome"
  | "amber"
  | "rose";

export interface Camera {
  terrain: number;
  weekly: number;
  angle: number;
  zoom: number;
}
