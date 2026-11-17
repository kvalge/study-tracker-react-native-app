import Ionicons from "@expo/vector-icons/Ionicons";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";

// Keep the splash screen up until the icon font is ready, so icons are never drawn blank.
// Called at load time (not awaited) so it runs before the first render.
SplashScreen.preventAutoHideAsync().catch((error: unknown) => {
  console.warn("Could not keep the splash screen up:", error);
});

/**
 * Root layout: preloads the Ionicons font, then shows a Stack without its own header
 * (the tab navigator shows the header). The status bar uses light icons so they stay
 * readable on the navy header.
 */
export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(Ionicons.font);

  // Hide the splash screen once the font is loaded, or if loading failed (the app still opens).
  useEffect(() => {
    if (fontError) {
      console.warn("Icon font failed to load:", fontError);
    }
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync().catch((error: unknown) => {
        console.warn("Could not hide the splash screen:", error);
      });
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
