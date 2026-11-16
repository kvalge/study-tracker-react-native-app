import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet } from "react-native";

import { Colors } from "@/constants/Colors";
import { Opacity, Sizes } from "@/constants/Layout";
import type { IoniconName } from "@/types/icons";

interface IconButtonProps {
  icon: IoniconName;
  onPress: () => void;
  /** Read by screen readers, since the button has no visible text. */
  accessibilityLabel: string;
  color?: string;
  size?: number;
}

/** Icon-only button with a touch target of at least 44x44 (e.g. the trash delete button). */
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  color = Colors.text,
  size = Sizes.icon,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: Sizes.minTouchTarget,
    minHeight: Sizes.minTouchTarget,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: Opacity.pressed,
  },
});
