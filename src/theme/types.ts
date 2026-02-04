/**
 * Theme type definitions.
 * Components must use these tokens only—no hardcoded style values.
 */

export interface ThemeColors {
  primary: string;
  primaryContrast: string;
  secondary: string;
  secondaryContrast: string;
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
}

export interface ThemeRadius {
  none: number;
  sm: number;
  md: number;
  lg: number;
  full: number;
}

export interface Theme {
  colors: ThemeColors;
  spacing: ThemeSpacing;
  radius: ThemeRadius;
}
