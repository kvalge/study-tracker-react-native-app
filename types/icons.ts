import type Ionicons from "@expo/vector-icons/Ionicons";
import type { ComponentProps } from "react";

/** Any valid Ionicons icon name, e.g. "trash-outline". */
export type IoniconName = ComponentProps<typeof Ionicons>["name"];
