import { Limits } from "@/constants/Limits";

/** Result of validating a form: either the cleaned values or a message for the error alert. */
export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: string };

/**
 * Converts text from a numeric input into a positive number.
 * Accepts a decimal comma ("1,5" -> 1.5) as well as a decimal point.
 * Returns null when the text is empty, not a finite number, or not greater than 0.
 */
export function parsePositiveNumber(input: string): number | null {
  const normalized = input.trim().replace(/,/g, ".");
  if (normalized === "") {
    return null;
  }

  const value = Number(normalized);
  if (!Number.isFinite(value) || value <= 0) {
    return null;
  }

  return value;
}

/** Validates the Add Subject form: name is required, weekly goal must be a number in (0, 168]. */
export function validateSubjectForm(
  name: string,
  weeklyGoalText: string,
): ValidationResult<{ name: string; weeklyGoal: number }> {
  const trimmedName = name.trim();
  if (trimmedName === "") {
    return { ok: false, error: "Please enter a subject name." };
  }

  const weeklyGoal = parsePositiveNumber(weeklyGoalText);
  if (weeklyGoal === null) {
    return {
      ok: false,
      error: "Weekly goal must be a number of hours greater than 0, for example 5 or 1,5.",
    };
  }
  if (weeklyGoal > Limits.maxWeeklyGoalHours) {
    return {
      ok: false,
      error: `Weekly goal cannot be more than ${Limits.maxWeeklyGoalHours} hours (the length of a week).`,
    };
  }

  return { ok: true, value: { name: trimmedName, weeklyGoal } };
}
