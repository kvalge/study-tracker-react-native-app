/** Input limits used by the forms and their validation. */
export const Limits = {
  /** Maximum number of characters in a subject name. */
  subjectNameMaxLength: 40,
  /** A week has 168 hours, so a larger weekly goal is impossible. */
  maxWeeklyGoalHours: 168,
} as const;
