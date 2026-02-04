/**
 * Centralized theme tokens.
 * All components must reference these values via theme—no hardcoded styles.
 */

import type { Theme } from './types';

export const defaultTheme: Theme = {
  colors: {
    primary: '#2563eb',
    primaryContrast: '#ffffff',
    secondary: '#64748b',
    secondaryContrast: '#ffffff',
    background: '#ffffff',
    surface: '#f8fafc',
    text: '#0f172a',
    textMuted: '#64748b',
    border: '#e2e8f0',
    error: '#dc2626',
    success: '#16a34a',
    warning: '#ea580c',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  radius: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },
};
