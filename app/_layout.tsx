import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

/**
 * Root layout: a Stack without its own header (the tab navigator shows the header).
 * The status bar uses light icons so they stay readable on the navy header.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
