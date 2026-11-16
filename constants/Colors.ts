/**
 * App color palette (light theme only).
 * Components must take every color from here, except the subject colors chosen by the user.
 */
export const Colors = {
  /** Navy blue: header, active tab, main buttons, FAB. */
  primary: "#1F3A5F",
  /** Dark red accent: same value as danger, for highlights. */
  accent: "#8B1E2D",
  /** Dark red: delete buttons, destructive actions, error text. */
  danger: "#8B1E2D",
  /** Green: positive feedback, e.g. a reached weekly goal. */
  success: "#2E7D6B",
  /** Very light gray screen background. */
  background: "#F3F4F6",
  /** White background for cards and modals. */
  card: "#FFFFFF",
  /** Dark gray main text. */
  text: "#1F2937",
  /** Medium gray secondary text, dates. */
  mutedText: "#6B7280",
  /** Light gray borders and the empty progress bar track. */
  border: "#D1D5DB",
  /** White text on navy or dark red buttons. */
  onPrimary: "#FFFFFF",
} as const;

/** Predefined colors for the subject color picker grid. */
export const SUBJECT_COLORS: readonly string[] = [
  "#1F3A5F",
  "#8B1E2D",
  "#2E7D6B",
  "#C27C0E",
  "#6B4E9B",
  "#4B5563",
  "#0E7490",
  "#B45309",
];
