/**
 * PhysioFit Theme Configuration
 * Defines colors, typography, and styling constants
 */

import {DefaultTheme} from 'react-native-paper';

export const colors = {
  // Primary brand colors
  primary: '#2E7D32', // Deep green for health/wellness
  primaryLight: '#4CAF50',
  primaryDark: '#1B5E20',
  
  // Secondary colors
  secondary: '#FF6B35', // Orange for energy/motivation
  secondaryLight: '#FF8A65',
  secondaryDark: '#E64A19',
  
  // Accent colors
  accent: '#00BCD4', // Cyan for technology/AI
  accentLight: '#4DD0E1',
  accentDark: '#0097A7',
  
  // Neutral colors
  background: '#FAFAFA',
  surface: '#FFFFFF',
  surfaceVariant: '#F5F5F5',
  
  // Text colors
  onPrimary: '#FFFFFF',
  onSecondary: '#FFFFFF',
  onBackground: '#212121',
  onSurface: '#212121',
  onSurfaceVariant: '#757575',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Exercise feedback colors
  correct: '#4CAF50',
  incorrect: '#F44336',
  neutral: '#9E9E9E',
  
  // Progress colors
  progressBackground: '#E0E0E0',
  progressFill: '#4CAF50',
  
  // Overlay colors
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

export const typography = {
  // Font families
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  // Line heights
  lineHeight: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 36,
    xxxl: 40,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 50,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
};

// React Native Paper theme configuration
export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    accent: colors.accent,
    background: colors.background,
    surface: colors.surface,
    text: colors.onSurface,
    onSurface: colors.onSurface,
    disabled: colors.onSurfaceVariant,
    placeholder: colors.onSurfaceVariant,
    backdrop: colors.overlay,
  },
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: typography.fontFamily.regular,
      fontWeight: 'normal',
    },
    medium: {
      fontFamily: typography.fontFamily.medium,
      fontWeight: '500',
    },
    light: {
      fontFamily: typography.fontFamily.regular,
      fontWeight: '300',
    },
    thin: {
      fontFamily: typography.fontFamily.regular,
      fontWeight: '100',
    },
  },
};

export default {
  colors,
  typography,
  spacing,
  borderRadius,
  shadows,
  theme,
};
