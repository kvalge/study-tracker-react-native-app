import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Radius, Sizes, Spacing } from "@/constants/Layout";
import type { Subject } from "@/types";
import { formatHours, getProgressPercent, minutesToHours } from "@/utils/progress";

import { IconButton } from "./IconButton";
import { ProgressBar } from "./ProgressBar";

interface SubjectCardProps {
  subject: Subject;
  /** Minutes studied for this subject in the current week. */
  weeklyMinutes: number;
  onDelete: (subject: Subject) => void;
}

/** Card showing a subject's name in its color, weekly hours vs. goal, a progress bar and a delete button. */
export function SubjectCard({ subject, weeklyMinutes, onDelete }: SubjectCardProps) {
  const hoursDone = minutesToHours(weeklyMinutes);
  const percent = getProgressPercent(hoursDone, subject.weeklyGoal);

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={[styles.name, { color: subject.color }]} numberOfLines={1}>
          {subject.name}
        </Text>
        <IconButton
          icon="trash-outline"
          color={Colors.danger}
          accessibilityLabel={`Delete subject ${subject.name}`}
          onPress={() => onDelete(subject)}
        />
      </View>
      <Text style={styles.hours}>
        This week: {formatHours(hoursDone)} / {formatHours(subject.weeklyGoal)} h
      </Text>
      <ProgressBar percent={percent} color={subject.color} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Sizes.cardPadding,
    gap: Spacing.sm,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  name: {
    flex: 1,
    fontSize: FontSize.large,
    fontWeight: "700",
  },
  hours: {
    fontSize: FontSize.body,
    color: Colors.mutedText,
  },
});
