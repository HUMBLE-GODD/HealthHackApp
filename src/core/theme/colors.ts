/**
 * Medical-Safe Color Palette
 * Priority: clarity > safety > speed > beauty
 * 
 * GREEN  = Normal / Safe / Success
 * YELLOW = Attention / Warning / Borderline
 * RED    = Critical / Danger / Emergency
 */

export const Colors = {
  // Primary Medical Colors
  primary: '#2563EB',        // Medical Blue - Trust & Professionalism
  primaryLight: '#3B82F6',
  primaryDark: '#1D4ED8',

  // Medical Status Colors (High Contrast)
  success: '#059669',        // Normal - Green
  successLight: '#10B981',
  successDark: '#047857',

  warning: '#D97706',        // Attention - Amber/Yellow
  warningLight: '#F59E0B',
  warningDark: '#B45309',

  critical: '#DC2626',       // Critical - Red
  criticalLight: '#EF4444',
  criticalDark: '#B91C1C',

  // Neutral Palette (High Contrast for Accessibility)
  background: '#FFFFFF',
  surface: '#F8FAFC',
  surfaceAlt: '#F1F5F9',
  
  text: '#0F172A',           // Near-black for maximum readability
  textSecondary: '#475569',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',

  border: '#CBD5E1',
  borderLight: '#E2E8F0',

  // Emergency Mode
  emergency: '#B91C1C',
  emergencyBackground: '#FEF2F2',

  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  
  // Disabled State
  disabled: '#94A3B8',
  disabledBackground: '#E2E8F0',
};

export type ColorKey = keyof typeof Colors;
