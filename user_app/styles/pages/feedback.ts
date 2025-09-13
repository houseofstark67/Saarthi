import { StyleSheet } from "react-native";
import { BRAND_COLORS } from "../colors";

export const feedbackStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BRAND_COLORS.light,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
    color: BRAND_COLORS.dark,
  },
  starsRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    height: 120,
    borderWidth: 1,
    borderColor: BRAND_COLORS.box_border,
    borderRadius: 8,
    padding: 10,
    textAlignVertical: "top",
    marginBottom: 20,
    backgroundColor: BRAND_COLORS.slight_fill,
    color: BRAND_COLORS.dark,
  },
  button: {
    backgroundColor: BRAND_COLORS.dark,
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: BRAND_COLORS.light,
    fontSize: 16,
    fontWeight: "600",
  },
});
