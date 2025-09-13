// layout.ts
import { StyleSheet } from "react-native";

export const layout = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
  spaceBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  center: { justifyContent: "center", alignItems: "center" },
  sectionPadding: { paddingHorizontal: 20, paddingVertical: 20 },
  heroPadding: { paddingHorizontal: 20, paddingVertical: 30, alignItems: "center" },
});
