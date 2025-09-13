import { ViewStyle, TextStyle } from "react-native";
import { LIGHT_BG, LIGHT_TEXT, BRAND_COLORS } from "../colors";

export const notificationsStyles = {
  container: {
    flex: 1,
    backgroundColor: LIGHT_BG,
  } as ViewStyle,

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 12,
    paddingHorizontal: 15,
    borderBottomWidth: 0,
    borderBottomColor: BRAND_COLORS.feature2,
    backgroundColor: LIGHT_BG,
  } as ViewStyle,

  backButton: {
    marginRight: 10,
  } as ViewStyle,

  headerText: {
    fontSize: 20,
    fontWeight: "600",
    color: LIGHT_TEXT,
  } as TextStyle,

  list: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  } as ViewStyle,

  notificationCard: (borderColor: string): ViewStyle => ({
    padding: 15,
    marginBottom: 10,
    backgroundColor: "#fdf7f1", // creamish fill
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: borderColor,
  }),

  notificationText: {
    fontSize: 15,
    color: LIGHT_TEXT,
    marginBottom: 5,
  } as TextStyle,

  notificationTime: {
    fontSize: 12,
    color: BRAND_COLORS.feature3,
  } as TextStyle,
};
