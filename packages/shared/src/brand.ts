export const APP_NAME = "Campvia";
export const APP_TAGLINE = "Your college life, figured out.";

/**
 * Core palette from `COLLEGEPLANNER/02 - Design/Design System.md`.
 * The full design system is Phase 1 work; these values only give Phase 0
 * diagnostic screens consistent branding on web and mobile.
 */
export const BRAND_COLORS = {
  primary: "#5147E5",
  primaryHover: "#4338CA",
  secondary: "#8A80FF",
  accent: "#19B99A",
  backgroundLight: "#F7F8FC",
  backgroundDark: "#101525",
  surfaceLight: "#FFFFFF",
  surfaceDark: "#1A2032",
  textPrimaryLight: "#182033",
  textSecondaryLight: "#596780",
  textPrimaryDark: "#F7F9FC",
  textSecondaryDark: "#B4BED0",
  borderLight: "#E2E7F0",
  borderDark: "#354059",
} as const;

export type BrandColor = keyof typeof BRAND_COLORS;
