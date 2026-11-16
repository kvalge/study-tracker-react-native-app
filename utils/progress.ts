import type { StudySession } from "@/types";

import { isInCurrentWeek } from "./date";

const MINUTES_PER_HOUR = 60;

/** Sums the minutes studied this week (Monday-Sunday) for each subject id. */
export function getWeeklyMinutesBySubject(
  sessions: StudySession[],
  now: Date = new Date(),
): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const session of sessions) {
    if (isInCurrentWeek(session.date, now)) {
      totals[session.subjectId] = (totals[session.subjectId] ?? 0) + session.duration;
    }
  }
  return totals;
}

/** Converts minutes to hours. */
export function minutesToHours(minutes: number): number {
  return minutes / MINUTES_PER_HOUR;
}

/** Returns studied hours as a percentage of the goal; 0 when the goal is not positive. */
export function getProgressPercent(hoursDone: number, goalHours: number): number {
  if (!(goalHours > 0)) {
    return 0;
  }
  return (hoursDone / goalHours) * 100;
}

/** Formats hours with at most one decimal and no trailing ".0" (e.g. 1.5, 2, 0.3). */
export function formatHours(hours: number): string {
  return Number(hours.toFixed(1)).toString();
}
