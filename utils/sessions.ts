import type { StudySession, Subject } from "@/types";

/** Returns the time of an ISO date in milliseconds, or 0 when the date is invalid. */
function toTime(iso: string): number {
  const time = new Date(iso).getTime();
  return Number.isNaN(time) ? 0 : time;
}

/** Returns a new array of sessions sorted newest first (by date, then by creation time). */
export function sortSessionsNewestFirst(sessions: StudySession[]): StudySession[] {
  return [...sessions].sort(
    (a, b) => toTime(b.date) - toTime(a.date) || toTime(b.createdAt) - toTime(a.createdAt),
  );
}

/** Builds a lookup table from subject id to subject, used to match sessions to their subject. */
export function indexSubjectsById(subjects: Subject[]): Map<string, Subject> {
  return new Map(subjects.map((subject) => [subject.id, subject]));
}
