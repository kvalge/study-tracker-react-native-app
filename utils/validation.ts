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
