import { useCallback, useMemo, useState } from "react";
import { FlatList, ListRenderItem, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AddSubjectModal } from "@/components/AddSubjectModal";
import { EmptyState } from "@/components/EmptyState";
import { FloatingAddButton } from "@/components/FloatingAddButton";
import { SubjectCard } from "@/components/SubjectCard";
import { Colors } from "@/constants/Colors";
import { Sizes, Spacing } from "@/constants/Layout";
import { useStudyData } from "@/hooks/useStudyData";
import type { Subject } from "@/types";
import { confirmDelete, showError } from "@/utils/alerts";
import { getWeeklyMinutesBySubject } from "@/utils/progress";

/**
 * Subjects screen: list of subjects with weekly progress, add (floating button + modal) and delete.
 * Only the left/right safe areas are applied: the header covers the top and the tab bar covers the bottom.
 */
export default function SubjectsScreen() {
  const { subjects, sessions, addSubject, deleteSubject } = useStudyData();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  const weeklyMinutes = useMemo(() => getWeeklyMinutesBySubject(sessions), [sessions]);

  /** Opens the Add Subject modal. */
  const openAddModal = useCallback(() => setIsAddModalVisible(true), []);

  /** Closes the Add Subject modal. */
  const closeAddModal = useCallback(() => setIsAddModalVisible(false), []);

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
        style={styles.list}
        data={subjects}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={ListSeparator}
        ListEmptyComponent={
          <EmptyState
            icon="book-outline"
            title="No subjects yet"
            message="Tap the + button to add your first subject and set a weekly study goal."
          />
        }
      />
      <FloatingAddButton onPress={openAddModal} accessibilityLabel="Add subject" />
      <AddSubjectModal
        visible={isAddModalVisible}
        onClose={closeAddModal}
        onSubmit={addSubject}
      />
    </SafeAreaView>
  );
}

/** Vertical space between cards. A contentContainerStyle gap is not counted in the FlatList scroll height. */
function ListSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  // Bounded height so the list scrolls instead of growing past the screen and getting clipped.
  list: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
    padding: Spacing.lg,
    // Extra bottom space so the floating add button never covers the last card.
    paddingBottom: Sizes.fabSize + Spacing.xl * 2,
  },
  separator: {
    height: Spacing.md,
  },
});
