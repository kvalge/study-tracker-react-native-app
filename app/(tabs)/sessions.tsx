import { useCallback, useMemo } from "react";
import { FlatList, ListRenderItem, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { SessionCard } from "@/components/SessionCard";
import { Colors } from "@/constants/Colors";
import { Sizes, Spacing } from "@/constants/Layout";
import { useStudyData } from "@/hooks/useStudyData";
import type { StudySession } from "@/types";
import { confirmDelete, showError } from "@/utils/alerts";
import { indexSubjectsById, sortSessionsNewestFirst } from "@/utils/sessions";

/**
 * Sessions screen: list of study sessions (newest first), each matched to its subject, with delete.
 * Only the left/right safe areas are applied: the header covers the top and the tab bar covers the bottom.
 */
export default function SessionsScreen() {
  const { subjects, sessions, deleteSession } = useStudyData();

  const sortedSessions = useMemo(() => sortSessionsNewestFirst(sessions), [sessions]);
  const subjectsById = useMemo(() => indexSubjectsById(subjects), [subjects]);

  /** Asks for confirmation, then deletes the session. */
  const handleDelete = useCallback(
    (session: StudySession) => {
      const subjectName = subjectsById.get(session.subjectId)?.name ?? "this subject";
      confirmDelete("Delete session", `Delete this ${subjectName} study session?`, () => {
        deleteSession(session.id).catch(() => showError("Could not delete", "Please try again."));
      });
    },
    [subjectsById, deleteSession],
  );

  /** Renders one session card with its matching subject. */
  const renderItem = useCallback<ListRenderItem<StudySession>>(
    ({ item }) => (
      <SessionCard
        session={item}
        subject={subjectsById.get(item.subjectId)}
        onDelete={handleDelete}
      />
    ),
    [subjectsById, handleDelete],
  );

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={sortedSessions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="rocket-outline"
            title="Ready when you are!"
            message="Every expert was once a beginner. Log your first study session and start building momentum."
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    flexGrow: 1,
    padding: Spacing.lg,
    // Extra bottom space so the floating add button (Task 8) never covers the last card.
    paddingBottom: Sizes.fabSize + Spacing.xl * 2,
    gap: Spacing.md,
  },
});
