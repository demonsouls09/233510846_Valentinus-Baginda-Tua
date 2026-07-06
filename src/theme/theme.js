import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

export const colors = {
  primary: "#006C4F",
  onPrimary: "#FFFFFF",
  secondary: "#52653A",
  tertiary: "#38656A",
  background: "#F8FAF6",
  surface: "#FFFFFF",
  surfaceVariant: "#E6EAE1",
  text: "#17201B",
  muted: "#66736C",
  border: "#D7DDD4",
  warning: "#A15C00"
};

export const appTheme = {
  ...MD3LightTheme,
  roundness: 8,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    tertiary: colors.tertiary,
    background: colors.background,
    surface: colors.surface,
    surfaceVariant: colors.surfaceVariant,
    outline: colors.border
  }
};

export const darkColors = {
  ...colors,
  background: "#101815",
  surface: "#18221E",
  surfaceVariant: "#26332D",
  text: "#E7F0EA",
  muted: "#B9C7BF",
  border: "#33433B"
};

export function buildTheme(darkMode = false) {
  const base = darkMode ? MD3DarkTheme : MD3LightTheme;
  const palette = darkMode ? darkColors : colors;

  return {
    ...base,
    roundness: 8,
    colors: {
      ...base.colors,
      primary: palette.primary,
      secondary: palette.secondary,
      tertiary: palette.tertiary,
      background: palette.background,
      surface: palette.surface,
      surfaceVariant: palette.surfaceVariant,
      outline: palette.border
    }
  };
}
