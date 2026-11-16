import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Radius, Sizes, Spacing } from "@/constants/Layout";

interface ColorPickerProps {
  label: string;
  colors: readonly string[];
  selectedColor: string;
  onSelect: (color: string) => void;
}

/** Grid of round color swatches; the selected one has a dark ring and a checkmark. */
export function ColorPicker({ label, colors, selectedColor, onSelect }: ColorPickerProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.grid} accessibilityRole="radiogroup">
        {colors.map((color, index) => {
          const isSelected = color === selectedColor;
          return (
            <Pressable
              key={color}
              onPress={() => onSelect(color)}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={`Color ${index + 1} of ${colors.length}`}
              style={[styles.swatch, { backgroundColor: color }, isSelected && styles.selected]}
            >
              {isSelected ? (
                <Ionicons name="checkmark" size={Sizes.icon} color={Colors.onPrimary} />
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: FontSize.body,
    fontWeight: "600",
    color: Colors.text,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
  },
  swatch: {
    width: Sizes.minTouchTarget,
    height: Sizes.minTouchTarget,
    borderRadius: Radius.round,
    alignItems: "center",
    justifyContent: "center",
  },
  selected: {
    borderWidth: Sizes.selectedBorderWidth,
    borderColor: Colors.text,
  },
});
