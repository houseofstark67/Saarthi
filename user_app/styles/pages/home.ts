import { ViewStyle, TextStyle } from "react-native";
import { LIGHT_BG, LIGHT_TEXT, DARK_BG, BRAND_COLORS } from "../colors";

export const homeStyles = {
  container: {
    flex: 1,
    backgroundColor: LIGHT_BG,
  } as ViewStyle,

  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: LIGHT_BG,
  } as ViewStyle,

  greetingText: {
    fontSize: 24,
    fontWeight: "bold",
    color: LIGHT_TEXT,
  } as TextStyle,

  greetingSubText: {
    fontSize: 16,
    color: BRAND_COLORS.subtext,
    marginTop: 4,
  } as TextStyle,

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: DARK_BG,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
  } as ViewStyle,

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: LIGHT_TEXT,
    marginLeft: 12,
  } as TextStyle,

  searchPlaceholder: {
    color: LIGHT_TEXT,
  } as TextStyle,

  trafficStatCard: {
    flex: 1,
    backgroundColor: BRAND_COLORS.slight_fill,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
    alignItems: "center",
  } as ViewStyle,

  statValue: (color: string): TextStyle => ({
    fontSize: 18,
    fontWeight: "bold",
    color,
    marginBottom: 4,
  }),

  statLabel: {
    fontSize: 12,
    color: BRAND_COLORS.feature3,
    textAlign: "center",
  } as TextStyle,

  mapContainer: {
    height: 250,
    borderRadius: 15,
    borderWidth: 1,
    overflow: "hidden",
    backgroundColor: BRAND_COLORS.map,
  } as ViewStyle,

  quickActionCard: (bgColor: string): ViewStyle => ({
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND_COLORS.slight_fill,
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
  }),

  quickActionIconContainer: (bgColor: string): ViewStyle => ({
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: bgColor,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  }),

  quickActionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: LIGHT_TEXT,
    marginBottom: 4,
  } as TextStyle,

  quickActionSubtitle: {
    fontSize: 14,
    color: BRAND_COLORS.subtext,
  } as TextStyle,

  notificationCard: (borderColor: string): ViewStyle => ({
    backgroundColor: BRAND_COLORS.slight_fill,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderLeftWidth: 4,
    borderLeftColor: borderColor,
  }),

  notificationText: {
    flex: 1,
    fontSize: 14,
    color: LIGHT_TEXT,
    lineHeight: 20,
    marginRight: 10,
  } as TextStyle,

  notificationTime: {
    fontSize: 12,
    color: BRAND_COLORS.feature3,
    marginLeft: 4,
  } as TextStyle,

  // Footer
  footer: {
    backgroundColor: DARK_BG,
    paddingVertical: 15,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  } as ViewStyle,

  footerText: {
    color: BRAND_COLORS.light,
    fontSize: 14,
  } as TextStyle,
};
