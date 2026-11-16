import Ionicons from "@expo/vector-icons/Ionicons";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize, Opacity, Radius, Sizes, Spacing } from "@/constants/Layout";
import type { Subject } from "@/types";

interface SubjectRadioGroupProps {
  label: string;
  subjects: Subject[];
  selectedId: string | null;
  onSelect: (subjectId: string) => void;
}

/** Radio button list of subjects (Pressable + Ionicons radio icons); exactly one can be selected. */
export function SubjectRadioGroup({ label, subjects, selectedId, onSelect }: SubjectRadioGroupProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View accessibilityRole="radiogroup">
        {subjects.map((subject) => {
          const isSelected = subject.id === selectedId;
          return (
            <Pressable
              key={subject.id}
              onPress={() => onSelect(subject.id)}
              accessibilityRole="radio"
              accessibilityState={{ selected: isSelected }}
              accessibilityLabel={subject.name}
              style={({ pressed }) => [styles.option, pressed && styles.pressed]}
            >
              <Ionicons
                name={isSelected ? "radio-button-on" : "radio-button-off"}
                size={Sizes.icon}
                color={isSelected ? Colors.primary : Colors.mutedText}
              />
              <View style={[styles.dot, { backgroundColor: subject.color }]} />
              <Text
                style={[styles.name, isSelected && styles.nameSelected]}
                numberOfLines={1}
              >
                {subject.name}
              </Text>
            </Pressable>
          );
        })}
      </View>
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
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    minHeight: Sizes.minTouchTarget,
  },
  pressed: {
    opacity: Opacity.pressed,
  },
  dot: {
    width: Spacing.md,
    height: Spacing.md,
    borderRadius: Radius.round,
  },
  name: {
    flex: 1,
    fontSize: FontSize.medium,
    color: Colors.text,
  },
  nameSelected: {
    fontWeight: "600",
  },
});
