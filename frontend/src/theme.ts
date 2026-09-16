import { useMemo } from "react";
import { Appearance, StyleSheet, useColorScheme } from "react-native";

export type ColorScheme = "light" | "dark";

const light = {
  // Surfaces
  surface: "#FFFBF5",
  onSurface: "#431407",
  surfaceSecondary: "#FFFFFF",
  onSurfaceSecondary: "#431407",
  surfaceTertiary: "#FFEDD5",
  onSurfaceTertiary: "#9A3412",
  surfaceInverse: "#27272A",
  onSurfaceInverse: "#FEFCE8",
  muted: "#78350F",

  // Brand
  brand: "#F59E0B",
  onBrand: "#FFFFFF",
  brandPrimary: "#D97706",
  onBrandPrimary: "#FFFFFF",
  brandSecondary: "#FDBA74",
  onBrandSecondary: "#431407",
  brandTertiary: "#FEF3C7",
  onBrandTertiary: "#9A3412",

  // Status
  success: "#65A30D",
  onSuccess: "#FFFFFF",
  warning: "#EAB308",
  onWarning: "#431407",
  error: "#DC2626",
  onError: "#FFFFFF",
  info: "#D97706",
  onInfo: "#FFFFFF",

  // Lines
  border: "#FED7AA",
  borderStrong: "#FDBA74",
  divider: "#FFEDD5",
};

export type ThemeColors = typeof light;

export const defaultScheme = "light" satisfies ColorScheme;

export const themes: { light: ThemeColors; dark?: ThemeColors } = { light };

export function setColorScheme(scheme: ColorScheme | null) {
  Appearance.setColorScheme?.(scheme ?? "unspecified");
}

setColorScheme?.(themes.dark ? null : defaultScheme);

export function useTheme(): { scheme: ColorScheme; colors: ThemeColors } {
  const system = useColorScheme();
  const scheme: ColorScheme = system && themes[system] ? system : defaultScheme;
  return { scheme, colors: themes[scheme] ?? themes.light };
}

export function makeStyles<T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>>(
  factory: (colors: ThemeColors) => T & StyleSheet.NamedStyles<any>,
): () => T {
  return function useStyles(): T {
    const { colors } = useTheme();
    return useMemo(() => StyleSheet.create(factory(colors)), [colors]);
  };
}

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

// Handy for typography rules
export const fontFamily = {
  display: undefined as string | undefined, // Fredoka not loaded; use default
  text: undefined as string | undefined, // Nunito not loaded; use default
};
