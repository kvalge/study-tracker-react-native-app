const MS_PER_MINUTE = 60 * 1000;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;
const DAYS_PER_WEEK = 7;

const MINUTES_PER_HOUR = 60;

/** Formats a duration in minutes as "45 min", "2 h" or "1 h 30 min" (rounded to whole minutes). */
export function formatDuration(minutes: number): string {
  const totalMinutes = Math.round(minutes);
  if (totalMinutes < 1) {
    return "<1 min";
  }

  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const rest = totalMinutes % MINUTES_PER_HOUR;
  if (hours === 0) {
    return `${rest} min`;
  }
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Returns a new Date set to 00:00 local time on the same calendar day. */
function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Parses an ISO date string; returns null when the string is not a valid date. */
function parseDate(iso: string): Date | null {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Returns Monday 00:00 (local time) of the week that contains the given date. */
export function getWeekStart(now: Date = new Date()): Date {
  // getDay(): Sunday = 0 ... Saturday = 6. Shift so Monday = 0 ... Sunday = 6.
  const daysSinceMonday = (now.getDay() + 6) % DAYS_PER_WEEK;
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysSinceMonday);
}

/** Returns next Monday 00:00 (local time): the exclusive end of the current week. */
export function getWeekEnd(now: Date = new Date()): Date {
  const start = getWeekStart(now);
  return new Date(start.getFullYear(), start.getMonth(), start.getDate() + DAYS_PER_WEEK);
}

/** Checks whether an ISO date falls in the current Monday-Sunday week. Invalid dates return false. */
export function isInCurrentWeek(iso: string, now: Date = new Date()): boolean {
  const date = parseDate(iso);
  if (!date) {
    return false;
  }
  return date >= getWeekStart(now) && date < getWeekEnd(now);
}

/**
 * Formats an ISO date relative to now, e.g. "Just now", "15 min ago", "3 h ago",
 * "Yesterday", "4 days ago", or a locale date for anything older than a week.
 */
export function formatRelativeDate(iso: string, now: Date = new Date()): string {
  const date = parseDate(iso);
  if (!date) {
    return "Unknown date";
  }

  const diffMs = now.getTime() - date.getTime();
  // Round because a day can be 23 or 25 hours long when daylight saving time changes.
  const calendarDaysAgo = Math.round(
    (startOfDay(now).getTime() - startOfDay(date).getTime()) / MS_PER_DAY,
  );

  if (calendarDaysAgo <= 0) {
    if (diffMs < MS_PER_MINUTE) {
      return "Just now";
    }
    if (diffMs < MS_PER_HOUR) {
      return `${Math.floor(diffMs / MS_PER_MINUTE)} min ago`;
    }
    return `${Math.floor(diffMs / MS_PER_HOUR)} h ago`;
  }
  if (calendarDaysAgo === 1) {
    return "Yesterday";
  }
  if (calendarDaysAgo < DAYS_PER_WEEK) {
    return `${calendarDaysAgo} days ago`;
  }
  return date.toLocaleDateString();
}
