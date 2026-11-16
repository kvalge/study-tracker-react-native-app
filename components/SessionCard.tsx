import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Radius, Sizes, Spacing } from "@/constants/Layout";
import type { StudySession, Subject } from "@/types";
import { formatDuration, formatRelativeDate } from "@/utils/date";

import { IconButton } from "./IconButton";

interface SessionCardProps {
  session: StudySession;
  /** The session's subject; undefined if it can no longer be found. */
  subject: Subject | undefined;
  onDelete: (session: StudySession) => void;
}

const UNKNOWN_SUBJECT_NAME = "Unknown subject";

/** Card showing a session's subject (colored dot + name), relative date, duration, notes and a delete button. */
export function SessionCard({ session, subject, onDelete }: SessionCardProps) {
  const subjectName = subject?.name ?? UNKNOWN_SUBJECT_NAME;
  const subjectColor = subject?.color ?? Colors.mutedText;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={[styles.dot, { backgroundColor: subjectColor }]} />
        <Text style={styles.subjectName} numberOfLines={1}>
          {subjectName}
        </Text>
        <IconButton
          icon="trash-outline"
          color={Colors.danger}
          accessibilityLabel={`Delete ${subjectName} session`}
          onPress={() => onDelete(session)}
        />
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons name="calendar-outline" size={FontSize.medium} color={Colors.mutedText} />
          <Text style={styles.metaText}>{formatRelativeDate(session.date)}</Text>
        </View>
        <View style={styles.metaItem}>
          <Ionicons name="time-outline" size={FontSize.medium} color={Colors.mutedText} />
          <Text style={styles.metaText}>{formatDuration(session.duration)}</Text>
        </View>
      </View>

      {session.note ? (
        <View style={styles.notes}>
          <Text style={styles.notesLabel}>Notes</Text>
          <Text style={styles.notesText}>{session.note}</Text>
        </View>
      ) : null}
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
  dot: {
    width: Spacing.md,
    height: Spacing.md,
    borderRadius: Radius.round,
  },
  subjectName: {
    flex: 1,
    fontSize: FontSize.large,
    fontWeight: "700",
    color: Colors.text,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.lg,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
  metaText: {
    fontSize: FontSize.body,
    color: Colors.mutedText,
  },
  notes: {
    marginTop: Spacing.xs,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.xs,
  },
  notesLabel: {
    fontSize: FontSize.small,
    fontWeight: "600",
    color: Colors.mutedText,
  },
  notesText: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
});
