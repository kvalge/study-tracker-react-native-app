import { Alert } from "react-native";

/** Shows a Cancel / Delete confirmation; onConfirm runs only when the user taps Delete. */
export function confirmDelete(title: string, message: string, onConfirm: () => void): void {
  Alert.alert(title, message, [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: onConfirm },
  ]);
}

/** Shows a simple error alert with an OK button. */
export function showError(title: string, message: string): void {
  Alert.alert(title, message);
}
