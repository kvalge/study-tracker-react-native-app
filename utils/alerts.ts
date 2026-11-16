import { Alert } from "react-native";

/** Shows a Cancel / Delete confirmation; onConfirm runs only when the user taps Delete. */
export function confirmDelete(title: string, message: string, onConfirm: () => void): void {
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: onConfirm },
  ]);
}

/** Tells the user to create a subject before logging a session, with a shortcut to the Subjects tab. */
export function askToAddSubjectFirst(onGoToSubjects: () => void): void {
  Alert.alert("No subjects yet", "Add a subject first, then you can log study sessions for it.", [
    { text: "Cancel", style: "cancel" },
    { text: "Go to Subjects", onPress: onGoToSubjects },
  ]);
}

/** Shows a simple error alert with an OK button. */
export function showError(title: string, message: string): void {
  Alert.alert(title, message);
}
