import { StyleSheet } from "react-native";
import { BRAND_COLORS } from "../colors";

export const emergencySOSStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BRAND_COLORS.light,
  },

  // Header
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: BRAND_COLORS.light,
  },
  headerActive: {
    backgroundColor: BRAND_COLORS.light,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  headerIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: BRAND_COLORS.dark,
  },
  headerSubtitle: {
    fontSize: 16,
    color: BRAND_COLORS.subtext,
  },
  headerSubtitleActive: {
    fontWeight: "600",
    color: BRAND_COLORS.dark,
  },

  // Map
  mapWrapper: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  mapContainer: {
    height: 250,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: BRAND_COLORS.light,
    marginBottom: 15,
  },

  // Status
  statusCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: BRAND_COLORS.slight_fill,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BRAND_COLORS.heatLow,
  },
  statusValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: BRAND_COLORS.heatLow,
  },
  statusLabel: {
    fontSize: 12,
    color: BRAND_COLORS.subtext,
    marginTop: 2,
  },

  // Cancel
  cancelBtn: {
    backgroundColor: BRAND_COLORS.subtext,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignSelf: "center",
    marginTop: 15,
  },
  cancelBtnText: {
    color: BRAND_COLORS.light,
    fontSize: 16,
    fontWeight: "600",
  },

  // Services
  servicesWrapper: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  servicesTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: BRAND_COLORS.dark,
    marginBottom: 15,
  },
  serviceCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND_COLORS.slight_fill,
    borderRadius: 15,
    padding: 20,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
  },
  serviceIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 20,
  },
  serviceTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: BRAND_COLORS.dark,
    marginBottom: 4,
  },
  serviceSubtitle: {
    fontSize: 14,
    color: BRAND_COLORS.subtext,
    marginBottom: 8,
  },
  serviceInfoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  serviceInfo: {
    fontSize: 14,
    color: BRAND_COLORS.subtext,
    marginLeft: 4,
    marginRight: 15,
  },
  serviceIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
