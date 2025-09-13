import { StyleSheet } from "react-native";
import { BRAND_COLORS } from "../colors";

export const settingsStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BRAND_COLORS.light,
    padding: 20,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  settingLabel: {
    fontSize: 16,
    color: BRAND_COLORS.dark,
  },
});
