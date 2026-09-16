import { createContext, useContext, useMemo } from 'react';
import { Appearance, Platform, StyleSheet } from 'react-native';
export type ColorScheme = 'light' | 'dark';
const light = {
  surface: '#F9F3E5', onSurface: '#3E3323', surfaceSecondary: '#FFFBF2', onSurfaceSecondary: '#3E3323',
  surfaceTertiary: '#EBD4A5', onSurfaceTertiary: '#5B513B', surfaceInverse: '#293B30', onSurfaceInverse: '#FFF4D9', muted: '#695337',
  brand: '#E5AC46', onBrand: '#3F2D17', brandPrimary: '#875318', onBrandPrimary: '#FFFCF3',
  brandSecondary: '#E6C68F', onBrandSecondary: '#4A351D', brandTertiary: '#F4E7C4', onBrandTertiary: '#70521F',
  success: '#4A7050', onSuccess: '#FFFCF3', warning: '#A46B20', onWarning: '#FFFCF3', error: '#A44538', onError: '#FFFCF3', info: '#536B66', onInfo: '#FFFCF3',
  border: '#E2D5BD', borderStrong: '#BAA47C', divider: '#EDE4D4', overlay: 'rgba(21,32,22,0.65)', transparent: 'transparent', heroText: '#FFF5DD', fireflyLight: '#FFE39A', fireflyHalo: 'rgba(255,220,117,0.16)',
};
export type ThemeColors = typeof light;
const dark: ThemeColors = { ...light, surface: '#1C2825', onSurface: '#F0E9D8', surfaceSecondary: '#26352E', onSurfaceSecondary: '#F0E9D8', surfaceTertiary: '#334237', onSurfaceTertiary: '#D8CFB8', surfaceInverse: '#E9D6A8', onSurfaceInverse: '#26352E', muted: '#B9BEAA', brand: '#E6B45E', onBrand: '#332A1C', brandPrimary: '#EDBB68', onBrandPrimary: '#332A1C', brandSecondary: '#695A3C', onBrandSecondary: '#F0DEB7', brandTertiary: '#403D2B', onBrandTertiary: '#E9CA87', border: '#435041', borderStrong: '#647158', divider: '#384537', success: '#A9C18E', error: '#F0A091', info: '#B4C8BE' };
export const ThemeContext = createContext<ColorScheme>('light');
export const themes = { light, dark };
export const defaultScheme: ColorScheme = 'light';
export function useTheme() { const scheme = useContext(ThemeContext); return { scheme, colors: themes[scheme] }; }
export function setColorScheme(scheme: ColorScheme | null) { Appearance.setColorScheme?.(scheme ?? 'unspecified'); }
export function makeStyles<T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>>(factory: (colors: ThemeColors) => T): () => T { return function useStyles() { const { colors } = useTheme(); return useMemo(() => StyleSheet.create(factory(colors)), [colors]); }; }
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, xxxl: 48 } as const;
export const radius = { sm: 8, md: 16, lg: 24, pill: 999 } as const;
export const fontFamily = { display: Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' }), text: undefined };