import { useCallback, useMemo } from "react";
import { FlatList, ListRenderItem, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { EmptyState } from "@/components/EmptyState";
import { SubjectCard } from "@/components/SubjectCard";
import { Colors } from "@/constants/Colors";
import { Sizes, Spacing } from "@/constants/Layout";
import { useStudyData } from "@/hooks/useStudyData";
import type { Subject } from "@/types";
import { confirmDelete, showError } from "@/utils/alerts";
import { getWeeklyMinutesBySubject } from "@/utils/progress";

/**
 * Subjects screen: list of subjects with weekly progress and delete.
 * Only the left/right safe areas are applied: the header covers the top and the tab bar covers the bottom.
 */
export default function SubjectsScreen() {
  const { subjects, sessions, deleteSubject } = useStudyData();

  const weeklyMinutes = useMemo(() => getWeeklyMinutesBySubject(sessions), [sessions]);

  /** Asks for confirmation, then deletes the subject and all of its sessions. */
  const handleDelete = useCallback(
    (subject: Subject) => {
      confirmDelete(
        "Delete subject",
        `Delete "${subject.name}" and all of its study sessions?`,
        () => {
          deleteSubject(subject.id).catch(() =>
            showError("Could not delete", "Please try again."),
          );
        },
      );
    },
    [deleteSubject],
  );

  /** Renders one subject card. */
  const renderItem = useCallback<ListRenderItem<Subject>>(
    ({ item }) => (
      <SubjectCard
        subject={item}
        weeklyMinutes={weeklyMinutes[item.id] ?? 0}
        onDelete={handleDelete}
      />
    ),
    [weeklyMinutes, handleDelete],
  );

  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <FlatList
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState
            icon="book-outline"
            title="No subjects yet"
            message="Add your first subject to start tracking your weekly study goals."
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
    // Extra bottom space so the floating add button never covers the last card.
    paddingBottom: Sizes.fabSize + Spacing.xl * 2,
    gap: Spacing.md,
  },
});
