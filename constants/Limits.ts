/** Input limits used by the forms and their validation. */
export const Limits = {
  /** Maximum number of characters in a subject name. */
  subjectNameMaxLength: 40,
  /** A week has 168 hours, so a larger weekly goal is impossible. */
  maxWeeklyGoalHours: 168,
  /** A day has 1440 minutes, so one session cannot be longer. */
  maxSessionMinutes: 1440,
  /** Maximum number of characters in session notes. */
  sessionNoteMaxLength: 500,
} as const;
