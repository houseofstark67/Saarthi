// components.ts
import { StyleSheet } from "react-native";
import { COLORS } from "./colors";

export const componentStyles = StyleSheet.create({
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  cardWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 10,
    backgroundColor: COLORS.cardBg,
  },
  smallBadge: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  scrollContainer: {
    paddingBottom: 20,
  },
});
