/**
 * Theme Configuration
 * Centralized theme for the HealthApp
 * 
 * Very light blue medical theme - calm, professional, trustworthy
 */

export const theme = {
  // Colors
  colors: {
    // Backgrounds
    background: '#F0F7FF',       // Very light blue - main app background
    backgroundAlt: '#E8F4FF',    // Slightly deeper light blue
    card: '#FFFFFF',             // Pure white cards
    
    // Primary palette
    primary: '#4A90D9',          // Soft blue - main actions
    primaryLight: '#E3F0FF',     // Very light blue tint
    primaryDark: '#2E6AB3',      // Deeper blue for emphasis
    
    // Doctor mode accent
    doctorPrimary: '#3A7BC8',    // Slightly deeper professional blue
    doctorBackground: '#EBF5FF', // Doctor mode background
    
    // Text colors
    textPrimary: '#1A365D',      // Dark blue-grey for main text
    textSecondary: '#64748B',    // Soft grey for secondary
    textMuted: '#94A3B8',        // Muted grey
    textWhite: '#FFFFFF',        // White text for dark backgrounds
    
    // Status colors (softened)
    success: '#4CAF7D',          // Soft green
    successLight: '#E8F7EF',     // Light green background
    warning: '#E5A84D',          // Soft amber
    warningLight: '#FFF8EB',     // Light amber background
    danger: '#E06469',           // Soft red
    dangerLight: '#FFF0F0',      // Light red background
    
    // Neutral
    border: '#E2EBF5',           // Soft blue-grey border
    divider: '#EDF2F7',          // Very light divider
    shadow: '#1A365D',           // Shadow color base
    
    // Special
    overlay: 'rgba(26, 54, 93, 0.5)',  // Dark overlay
  },
  
  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  // Border radius
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    round: 9999,
  },
  
  // Shadows (light, airy)
  shadows: {
    sm: {
      shadowColor: '#1A365D',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 4,
      elevation: 2,
    },
    md: {
      shadowColor: '#1A365D',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: '#1A365D',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 5,
    },
  },
  
  // Typography
  typography: {
    h1: {
      fontSize: 28,
      fontWeight: '800' as const,
    },
    h2: {
      fontSize: 22,
      fontWeight: '700' as const,
    },
    h3: {
      fontSize: 18,
      fontWeight: '700' as const,
    },
    body: {
      fontSize: 16,
      fontWeight: '400' as const,
    },
    bodySmall: {
      fontSize: 14,
      fontWeight: '400' as const,
    },
    caption: {
      fontSize: 12,
      fontWeight: '500' as const,
    },
  },
};

// Type exports for TypeScript
export type Theme = typeof theme;
export type ThemeColors = typeof theme.colors;
