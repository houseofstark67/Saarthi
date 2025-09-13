import { StyleSheet } from "react-native";
import { BRAND_COLORS } from "../colors"; // adjust path if needed

export const reportIncidentStyles = StyleSheet.create({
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
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: BRAND_COLORS.dark,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: BRAND_COLORS.subtext,
  },

  // Sections
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: BRAND_COLORS.dark,
    marginBottom: 15,
  },

  // Incident list
  incidentList: { gap: 12 },
  incidentItem: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
    backgroundColor: BRAND_COLORS.slight_fill,
    borderColor: BRAND_COLORS.box_border,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  incidentTextWrapper: { flex: 1 },
  incidentTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: BRAND_COLORS.dark,
    marginBottom: 2,
  },
  incidentSubtitle: {
    fontSize: 14,
    color: BRAND_COLORS.subtext,
  },

  // Description
  descriptionInput: {
    backgroundColor: BRAND_COLORS.slight_fill,
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: BRAND_COLORS.dark,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
    minHeight: 100,
    textAlignVertical: "top",
  },

  // Location
  locationBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BRAND_COLORS.slight_fill,
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
  },
  locationText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: BRAND_COLORS.dark,
  },
  locationTextPlaceholder: {
    color: BRAND_COLORS.subtext,
  },
  refreshText: {
    fontSize: 14,
    color: BRAND_COLORS.accent,
    fontWeight: "500",
  },

  // Photos
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 15,
  },
  photoWrapper: { position: "relative" },
  photo: { width: 80, height: 80, borderRadius: 8 },
  removePhotoBtn: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: BRAND_COLORS.heatHigh,
    alignItems: "center",
    justifyContent: "center",
  },
  addPhotoBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: BRAND_COLORS.light,
    borderRadius: 12,
    padding: 15,
    borderWidth: 2,
    borderColor: BRAND_COLORS.box_border,
    borderStyle: "dashed",
  },
  addPhotoText: {
    marginLeft: 8,
    fontSize: 16,
    color: BRAND_COLORS.subtext,
    fontWeight: "500",
  },

  // Submit
  submitBtn: {
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: {
    color: BRAND_COLORS.light,
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  disclaimer: {
    fontSize: 12,
    color: BRAND_COLORS.subtext,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 16,
  },
});
