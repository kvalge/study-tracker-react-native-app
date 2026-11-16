import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors } from "@/constants/Colors";
import { Opacity, Radius, Shadow, Sizes, Spacing } from "@/constants/Layout";

interface FloatingAddButtonProps {
  onPress: () => void;
  accessibilityLabel: string;
}

/** Round navy "+" button floating in the bottom-right corner, kept clear of the right safe area. */
export function FloatingAddButton({ onPress, accessibilityLabel }: FloatingAddButtonProps) {
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.fab,
        { right: Spacing.xl + insets.right },
        pressed && styles.pressed,
      ]}
    >
      <Ionicons name="add" size={Sizes.icon + Spacing.sm} color={Colors.onPrimary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    bottom: Spacing.xl,
    width: Sizes.fabSize,
    height: Sizes.fabSize,
    borderRadius: Radius.round,
    backgroundColor: Colors.primary,
    alignItems: "center",
    justifyContent: "center",
    ...Shadow,
    shadowColor: Colors.text,
  },
  pressed: {
    opacity: Opacity.pressed,
  },
});
