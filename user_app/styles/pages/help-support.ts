import { StyleSheet } from "react-native";
import { BRAND_COLORS } from "../colors";

export const helpSupportStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BRAND_COLORS.light,
    padding: 20,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: BRAND_COLORS.dark,
    marginBottom: 15,
  },

  // 🔹 FAQ cards
  faqCard: {
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
    borderRadius: 8,
    backgroundColor: BRAND_COLORS.slight_fill,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 6,
    color: BRAND_COLORS.dark,
  },
  faqAnswer: {
    fontSize: 14,
    color: BRAND_COLORS.subtext,
    lineHeight: 20,
  },

  // 🔹 Email button
  emailBtn: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: BRAND_COLORS.feature3,
    marginBottom: 20,
    alignItems: "center",
  },
  emailBtnText: {
    color: BRAND_COLORS.light,
    fontSize: 16,
    fontWeight: "600",
  },

  // 🔹 Query input
  queryInput: {
    height: 100,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
    marginBottom: 10,
    backgroundColor: BRAND_COLORS.light,
  },

  // 🔹 Submit button
  submitBtn: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: BRAND_COLORS.dark,
    alignItems: "center",
    marginBottom: 20,
  },
  submitBtnText: {
    color: BRAND_COLORS.light,
    fontSize: 16,
    fontWeight: "600",
  },

  // 🔹 Open Queries
  queryCard: {
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
    borderRadius: 8,
    backgroundColor: BRAND_COLORS.light,
  },
  queryText: {
    fontSize: 14,
    color: BRAND_COLORS.dark,
    marginBottom: 6,
  },
  queryStatus: {
    fontSize: 14,
    fontWeight: "600",
  },

  // 🔹 Status variants
  statusInProgress: {
    color: BRAND_COLORS.heatMedium,
  },
  statusResolved: {
    color: BRAND_COLORS.heatLow,
  },
});
