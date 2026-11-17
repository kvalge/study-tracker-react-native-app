import { useRouter } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, ListRenderItem, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AddSessionModal } from "@/components/AddSessionModal";
import { EmptyState } from "@/components/EmptyState";
import { FloatingAddButton } from "@/components/FloatingAddButton";
import { SessionCard } from "@/components/SessionCard";
import { Colors } from "@/constants/Colors";
import { Sizes, Spacing } from "@/constants/Layout";
import { useStudyData } from "@/hooks/useStudyData";
import type { StudySession } from "@/types";
import { askToAddSubjectFirst, confirmDelete, showError } from "@/utils/alerts";
import { indexSubjectsById, sortSessionsNewestFirst } from "@/utils/sessions";

/**
 * Sessions screen: list of study sessions (newest first), each matched to its subject,
 * with add (floating button + modal, only when subjects exist) and delete.
 * Only the left/right safe areas are applied: the header covers the top and the tab bar covers the bottom.
 */
export default function SessionsScreen() {
  const router = useRouter();
  const { subjects, sessions, addSession, deleteSession } = useStudyData();
  const [isAddModalVisible, setIsAddModalVisible] = useState(false);

  const sortedSessions = useMemo(() => sortSessionsNewestFirst(sessions), [sessions]);
  const subjectsById = useMemo(() => indexSubjectsById(subjects), [subjects]);

  /** Opens the Add Session modal, or asks the user to add a subject first if there are none. */
  const handleAddPress = useCallback(() => {
    if (subjects.length === 0) {
      askToAddSubjectFirst(() => router.navigate("/subjects"));
      return;
    }
    setIsAddModalVisible(true);
  }, [subjects.length, router]);

  /** Closes the Add Session modal. */
  const closeAddModal = useCallback(() => setIsAddModalVisible(false), []);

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
        style={styles.list}
        data={sortedSessions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={ListSeparator}
        ListEmptyComponent={
          <EmptyState
            icon="rocket-outline"
            title="Ready when you are!"
            message="Every expert was once a beginner. Tap the + button to log your first study session and start building momentum."
          />
        }
      />
      <FloatingAddButton onPress={handleAddPress} accessibilityLabel="Add study session" />
      <AddSessionModal
        visible={isAddModalVisible}
        subjects={subjects}
        onClose={closeAddModal}
        onSubmit={addSession}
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
