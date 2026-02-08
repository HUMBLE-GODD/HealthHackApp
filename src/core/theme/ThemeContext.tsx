/**
 * Theme Context Provider
 * Provides theme values throughout the app
 */

import React, { createContext, useContext, ReactNode } from 'react';
import { Colors } from './colors';
import { Typography, FontSize, LineHeight } from './typography';
import { Spacing, BorderRadius, Shadow, TouchTargetSize } from './spacing';

export interface Theme {
  colors: typeof Colors;
  typography: typeof Typography;
  fontSize: typeof FontSize;
  lineHeight: typeof LineHeight;
  spacing: typeof Spacing;
  borderRadius: typeof BorderRadius;
  shadow: typeof Shadow;
  touchTarget: typeof TouchTargetSize;
}

const theme: Theme = {
  colors: Colors,
  typography: Typography,
  fontSize: FontSize,
  lineHeight: LineHeight,
  spacing: Spacing,
  borderRadius: BorderRadius,
  shadow: Shadow,
  touchTarget: TouchTargetSize,
};

const ThemeContext = createContext<Theme>(theme);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): Theme => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export { theme };
