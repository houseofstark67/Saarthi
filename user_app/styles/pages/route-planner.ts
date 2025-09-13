import { ViewStyle, TextStyle } from "react-native";
import { LIGHT_BG, LIGHT_TEXT, DARK_BG, BRAND_COLORS } from "../colors";

export const routePlannerStyles = {
  container: {
    flex: 1,
    backgroundColor: LIGHT_BG,
  } as ViewStyle,

  header: {
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: BRAND_COLORS.slight_fill,
    borderBottomWidth: 0,
    borderBottomColor: "#e2e8f0",
  } as ViewStyle,

  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e293b",
    marginBottom: 15,
  } as TextStyle,

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND_COLORS.slight_fill,
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  } as ViewStyle,

  inputDot: (color: string): ViewStyle => ({
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: color,
    marginRight: 12,
  }),

  input: {
    flex: 1,
    fontSize: 16,
    color: "#1e293b",
  } as TextStyle,

  searchButton: {
    backgroundColor: DARK_BG,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
  } as ViewStyle,

  searchButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  } as TextStyle,

  scrollContent: {
    padding: 20,
  } as ViewStyle,

  mapContainer: {
    height: 300,
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 20,
  } as ViewStyle,

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: 15,
  } as TextStyle,

  routeCard: (selected: boolean): ViewStyle => ({
    backgroundColor: selected ? "#fffafaff" : BRAND_COLORS.slight_fill,
    borderWidth: 2,
    borderColor: selected ? "#a13137" : "#f5e3d0ff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
  }),

  routeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  } as ViewStyle,

  routeIconContainer: (selected: boolean): ViewStyle => ({
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: selected ? "#a13137" : "#f1f5f9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  }),

  routeTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e365cff",
    marginBottom: 4,
  } as TextStyle,

  congestionText: (color: string): TextStyle => ({
    fontSize: 14,
    color,
    fontWeight: "500",
  }),

  selectedTick: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#a13137",
    alignItems: "center",
    justifyContent: "center",
  } as ViewStyle,

  routeStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  } as ViewStyle,

  statBox: {
    alignItems: "center",
  } as ViewStyle,

  statValue: (color: string): TextStyle => ({
    fontSize: 18,
    fontWeight: "bold",
    color,
  }),

  statLabel: {
    fontSize: 12,
    color: "#64748b",
  } as TextStyle,

  warningBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fffefbff",
    padding: 10,
    borderRadius: 8,
    marginTop: 15,
  } as ViewStyle,

  warningText: {
    fontSize: 12,
    color: "#92400e",
    marginLeft: 8,
    flex: 1,
  } as TextStyle,

  startButton: {
    backgroundColor: DARK_BG,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  } as ViewStyle,

  startButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  } as TextStyle,
};
