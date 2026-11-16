import { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { Colors } from "@/constants/Colors";
import { FontSize, Radius, Sizes, Spacing } from "@/constants/Layout";

import { FormButton } from "./FormButton";

interface FormModalProps {
  visible: boolean;
  title: string;
  submitLabel: string;
  isSubmitting?: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  children: ReactNode;
}

/**
 * Shared full-screen modal frame for forms: title, scrollable card with the fields,
 * and a Cancel / Submit row. Works in portrait and landscape, and keeps Submit
 * reachable when the keyboard is open.
 */
export function FormModal({
  visible,
  title,
  submitLabel,
  isSubmitting = false,
  onCancel,
  onSubmit,
  children,
}: FormModalProps) {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      onRequestClose={onCancel}
      supportedOrientations={["portrait", "landscape"]}
      statusBarTranslucent
      navigationBarTranslucent
    >
      {/* A Modal is a separate native window, so it measures its own safe-area insets. */}
      <SafeAreaProvider>
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView behavior="padding" style={styles.flex}>
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              keyboardShouldPersistTaps="handled"
            >
              <View style={styles.form}>
                <Text style={styles.title}>{title}</Text>
                <View style={styles.card}>{children}</View>
                <View style={styles.buttonRow}>
                  <FormButton
                    title="Cancel"
                    variant="secondary"
                    onPress={onCancel}
                    disabled={isSubmitting}
                    style={styles.button}
                  />
                  <FormButton
                    title={submitLabel}
                    onPress={onSubmit}
                    disabled={isSubmitting}
                    style={styles.button}
                  />
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Spacing.lg,
  },
  form: {
    width: "100%",
    maxWidth: Sizes.formMaxWidth,
    alignSelf: "center",
    gap: Spacing.lg,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: "700",
    color: Colors.text,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Sizes.cardPadding,
    gap: Spacing.lg,
  },
  buttonRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
  button: {
    flex: 1,
  },
});
