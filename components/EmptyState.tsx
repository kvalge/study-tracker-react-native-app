import Ionicons from "@expo/vector-icons/Ionicons";
import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Sizes, Spacing } from "@/constants/Layout";
import type { IoniconName } from "@/types/icons";

interface EmptyStateProps {
  icon: IoniconName;
  title: string;
  message?: string;
}

/** Friendly placeholder for an empty list: a large icon, a title and an optional message. */
export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={Sizes.emptyStateIcon} color={Colors.mutedText} />
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.large,
    fontWeight: "600",
    color: Colors.text,
    textAlign: "center",
  },
  message: {
    fontSize: FontSize.body,
    color: Colors.mutedText,
    textAlign: "center",
  },
});
