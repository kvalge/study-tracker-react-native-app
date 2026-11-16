import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Radius, Sizes, Spacing } from "@/constants/Layout";

interface ProgressBarProps {
  /** Progress in percent. Values outside 0-100 (or not a number) are clamped for the bar width. */
  percent: number;
  /** Fill color, usually the subject's color. */
  color: string;
}

/** Limits a percentage to the 0-100 range; non-finite values become 0. */
function clampPercent(percent: number): number {
  if (!Number.isFinite(percent)) {
    return 0;
  }
  return Math.min(100, Math.max(0, percent));
}

/** Horizontal progress bar (gray track, colored fill) with the percentage shown next to it. */
export function ProgressBar({ percent, color }: ProgressBarProps) {
  const clamped = clampPercent(percent);
  const label = `${Math.round(Number.isFinite(percent) ? Math.max(0, percent) : 0)}%`;

  return (
    <View
      style={styles.row}
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clamped) }}
    >
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  track: {
    flex: 1,
    height: Sizes.progressBarHeight,
    borderRadius: Radius.round,
    backgroundColor: Colors.border,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: Radius.round,
  },
  label: {
    minWidth: Sizes.minTouchTarget,
    textAlign: "right",
    fontSize: FontSize.body,
    fontWeight: "600",
    color: Colors.text,
  },
});
