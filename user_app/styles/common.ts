import { StyleSheet } from "react-native";
import { COLORS, LIGHT_BG, LIGHT_TEXT, DARK_BG, DARK_TEXT } from "./colors";
import { FONT_FAMILY } from "./fonts";

export const commonStyles = (isDarkMode: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDarkMode ? DARK_BG : LIGHT_BG,
      padding: 20,
    },
    text: {
      color: isDarkMode ? DARK_TEXT : LIGHT_TEXT,
      fontFamily: FONT_FAMILY.regular,
    },
    card: {
      backgroundColor: isDarkMode ? DARK_TEXT : COLORS.cardBg,
      borderRadius: 12,
      padding: 15,
      marginBottom: 10,
      borderWidth: 1,
      borderColor: COLORS.border,
      fontFamily: FONT_FAMILY.regular,
    },
    input: {
      backgroundColor: isDarkMode ? DARK_TEXT : COLORS.inputBg,
      borderWidth: 1,
      borderColor: COLORS.border,
      borderRadius: 8,
      padding: 10,
      marginBottom: 12,
      color: isDarkMode ? DARK_BG : LIGHT_TEXT,
      fontFamily: FONT_FAMILY.regular,
    },
    button: {
      backgroundColor: COLORS.primary,
      padding: 15,
      borderRadius: 8,
      alignItems: "center",
    },
    buttonText: {
      color: "#fff",
      fontWeight: "600",
      fontSize: 16,
      fontFamily: FONT_FAMILY.regular,
    },
  });
