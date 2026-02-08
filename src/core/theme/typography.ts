/**
 * Typography System
 * Large readable fonts for elderly users and accessibility
 * Minimum 16px for body, 20px for headings
 */

import { TextStyle } from 'react-native';

export const FontFamily = {
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',
};

export const FontSize = {
  // Headings
  h1: 32,
  h2: 28,
  h3: 24,
  h4: 20,

  // Body
  bodyLarge: 18,
  body: 16,
  bodySmall: 14,

  // Labels & Captions
  label: 14,
  caption: 12,

  // Emergency (Extra Large)
  emergency: 28,
  emergencyLabel: 20,
};

export const LineHeight = {
  h1: 40,
  h2: 36,
  h3: 32,
  h4: 28,
  bodyLarge: 26,
  body: 24,
  bodySmall: 20,
  label: 20,
  caption: 16,
};

export const Typography: Record<string, TextStyle> = {
  h1: {
    fontSize: FontSize.h1,
    lineHeight: LineHeight.h1,
    fontWeight: '700',
  },
  h2: {
    fontSize: FontSize.h2,
    lineHeight: LineHeight.h2,
    fontWeight: '700',
  },
  h3: {
    fontSize: FontSize.h3,
    lineHeight: LineHeight.h3,
    fontWeight: '600',
  },
  h4: {
    fontSize: FontSize.h4,
    lineHeight: LineHeight.h4,
    fontWeight: '600',
  },
  bodyLarge: {
    fontSize: FontSize.bodyLarge,
    lineHeight: LineHeight.bodyLarge,
    fontWeight: '400',
  },
  body: {
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    fontWeight: '400',
  },
  bodySmall: {
    fontSize: FontSize.bodySmall,
    lineHeight: LineHeight.bodySmall,
    fontWeight: '400',
  },
  label: {
    fontSize: FontSize.label,
    lineHeight: LineHeight.label,
    fontWeight: '500',
  },
  caption: {
    fontSize: FontSize.caption,
    lineHeight: LineHeight.caption,
    fontWeight: '400',
  },
  button: {
    fontSize: FontSize.body,
    lineHeight: LineHeight.body,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  buttonLarge: {
    fontSize: FontSize.bodyLarge,
    lineHeight: LineHeight.bodyLarge,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
};
