import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/Colors";
import { FontSize, Spacing } from "@/constants/Layout";

/**
 * Subjects screen (placeholder until Task 5).
 * Only the left/right safe areas are applied: the header covers the top and the tab bar covers the bottom.
 */
export default function SubjectsScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["left", "right"]}>
      <Text style={styles.text}>Subjects will appear here.</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
    backgroundColor: Colors.background,
  },
  text: {
    fontSize: FontSize.medium,
    color: Colors.mutedText,
  },
});
