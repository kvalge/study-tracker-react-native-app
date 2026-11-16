import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Radius, Sizes, Spacing } from "@/constants/Layout";

interface FormInputProps extends Omit<TextInputProps, "style"> {
  label: string;
}

/** Labeled text input with the same height, radius and font size in every modal. */
export function FormInput({ label, multiline, ...inputProps }: FormInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        multiline={multiline}
        accessibilityLabel={inputProps.accessibilityLabel ?? label}
        placeholderTextColor={Colors.mutedText}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.body,
    fontWeight: "600",
    color: Colors.text,
  },
  input: {
    minHeight: Sizes.controlHeight,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.control,
    backgroundColor: Colors.card,
    fontSize: FontSize.medium,
    color: Colors.text,
  },
  multiline: {
    minHeight: Sizes.multilineInputHeight,
    paddingVertical: Spacing.md,
    textAlignVertical: "top",
  },
});
