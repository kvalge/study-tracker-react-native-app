import { Pressable, StyleProp, StyleSheet, Text, ViewStyle } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Opacity, Radius, Sizes, Spacing } from "@/constants/Layout";

type FormButtonVariant = "primary" | "secondary";

interface FormButtonProps {
  title: string;
  onPress: () => void;
  /** "primary" = navy filled (Submit), "secondary" = white outlined (Cancel). */
  variant?: FormButtonVariant;
  disabled?: boolean;
  /** Layout-only style from the parent, e.g. flex: 1 for side-by-side buttons. */
  style?: StyleProp<ViewStyle>;
}

/** Button with the same height, radius and font size in every modal. */
export function FormButton({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  style,
}: FormButtonProps) {
  const isPrimary = variant === "primary";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.base,
        isPrimary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={[styles.text, isPrimary ? styles.primaryText : styles.secondaryText]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: Sizes.controlHeight,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.control,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.card,
    borderColor: Colors.border,
  },
  pressed: {
    opacity: Opacity.pressed,
  },
  disabled: {
    opacity: Opacity.disabled,
  },
  text: {
    fontSize: FontSize.medium,
    fontWeight: "600",
  },
  primaryText: {
    color: Colors.onPrimary,
  },
  secondaryText: {
    color: Colors.text,
  },
});
