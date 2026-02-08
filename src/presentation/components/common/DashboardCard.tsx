/**
 * Dashboard Card Component
 * Premium card for dashboard feature tiles
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';

interface DashboardCardProps {
  title: string;
  description?: string;
  icon: string;
  onPress: () => void;
  variant?: 'default' | 'primary' | 'danger' | 'success' | 'warning';
  badge?: string | number;
  compact?: boolean;
  style?: ViewStyle;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  description,
  icon,
  onPress,
  variant = 'default',
  badge,
  compact = false,
  style,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: Colors.primary, borderColor: Colors.primaryDark };
      case 'danger':
        return { backgroundColor: Colors.critical, borderColor: Colors.criticalDark };
      case 'success':
        return { backgroundColor: Colors.success, borderColor: Colors.successDark };
      case 'warning':
        return { backgroundColor: Colors.warning, borderColor: Colors.warningDark };
      default:
        return { backgroundColor: Colors.background, borderColor: Colors.borderLight };
    }
  };

  const isColored = variant !== 'default';
  const variantStyles = getVariantStyles();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        compact && styles.containerCompact,
        variantStyles,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      {badge !== undefined && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      )}
      
      <View style={[styles.iconContainer, compact && styles.iconContainerCompact]}>
        <Text style={[styles.icon, compact && styles.iconCompact]}>{icon}</Text>
      </View>
      
      <Text
        style={[
          styles.title,
          compact && styles.titleCompact,
          isColored && styles.titleLight,
        ]}
        numberOfLines={1}
      >
        {title}
      </Text>
      
      {description && !compact && (
        <Text
          style={[styles.description, isColored && styles.descriptionLight]}
          numberOfLines={2}
        >
          {description}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '48%',
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
    ...Shadow.sm,
    minHeight: 140,
  },
  containerCompact: {
    minHeight: 100,
    padding: Spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  iconContainerCompact: {
    width: 44,
    height: 44,
    marginBottom: Spacing.sm,
  },
  icon: {
    fontSize: 28,
  },
  iconCompact: {
    fontSize: 22,
  },
  title: {
    ...Typography.label,
    color: Colors.text,
    fontWeight: '600',
  },
  titleCompact: {
    fontSize: 13,
  },
  titleLight: {
    color: Colors.textInverse,
  },
  description: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    lineHeight: 16,
  },
  descriptionLight: {
    color: 'rgba(255,255,255,0.8)',
  },
  badge: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: Colors.critical,
    borderRadius: 12,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontWeight: '700',
    fontSize: 11,
  },
});
