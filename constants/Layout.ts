/** Spacing scale used for padding, margins and gaps. */
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

/** Font sizes used across the app. */
export const FontSize = {
  small: 12,
  body: 14,
  medium: 16,
  large: 18,
  title: 22,
} as const;

/** Corner radius values. */
export const Radius = {
  /** Cards and modal containers. */
  card: 12,
  /** Buttons and text inputs (same in every modal). */
  control: 8,
  /** Fully rounded shapes such as the progress bar and color swatches. */
  round: 999,
} as const;

/** Shared sizes for cards, controls and touch targets. */
export const Sizes = {
  /** Inner padding of every card. */
  cardPadding: 16,
  /** Minimum width and height of any tappable element. */
  minTouchTarget: 44,
  /** Height of buttons and single-line inputs in every modal. */
  controlHeight: 48,
  /** Height of the progress bar track. */
  progressBarHeight: 8,
  /** Diameter of the floating add button. */
  fabSize: 56,
  /** Standard icon size. */
  icon: 24,
  /** Large icon shown in empty states. */
  emptyStateIcon: 64,
  /** Height of multi-line inputs such as session notes. */
  multilineInputHeight: 96,
  /** Maximum width of modal forms, so they stay readable on wide landscape screens. */
  formMaxWidth: 600,
  /** Border width that marks the selected color swatch. */
  selectedBorderWidth: 3,
} as const;

/** Small shadow for floating elements (elevation on Android, shadow* on iOS). */
export const Shadow = {
  elevation: 4,
  shadowOpacity: 0.25,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
} as const;

/** Opacity values for interactive feedback. */
export const Opacity = {
  /** Applied to buttons while they are pressed. */
  pressed: 0.7,
  /** Applied to disabled buttons. */
  disabled: 0.5,
} as const;
