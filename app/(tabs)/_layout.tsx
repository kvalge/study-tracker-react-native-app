import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";
import { ComponentProps } from "react";
import { StyleSheet } from "react-native";

import { Colors } from "@/constants/Colors";
import { FontSize } from "@/constants/Layout";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

interface TabIconProps {
  focused: boolean;
  color: string;
  size: number;
}

/** Returns a tabBarIcon renderer that shows the filled icon when the tab is active, outline otherwise. */
function renderTabIcon(activeIcon: IoniconName, inactiveIcon: IoniconName) {
  return function TabIcon({ focused, color, size }: TabIconProps) {
    return <Ionicons name={focused ? activeIcon : inactiveIcon} size={size} color={color} />;
  };
}

/** Tab navigator with the Subjects and Sessions tabs and a navy header. */
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: Colors.onPrimary,
        headerTitleStyle: styles.headerTitle,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.mutedText,
        tabBarStyle: styles.tabBar,
        sceneStyle: styles.scene,
      }}
    >
      <Tabs.Screen
        name="subjects"
        options={{
          title: "Subjects",
          tabBarIcon: renderTabIcon("book", "book-outline"),
        }}
      />
      <Tabs.Screen
        name="sessions"
        options={{
          title: "Sessions",
          tabBarIcon: renderTabIcon("time", "time-outline"),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.primary,
  },
  headerTitle: {
    fontSize: FontSize.large,
    fontWeight: "600",
  },
  tabBar: {
    backgroundColor: Colors.card,
    borderTopColor: Colors.border,
  },
  scene: {
    backgroundColor: Colors.background,
  },
});
