/**
 * Screen Header Component
 * Consistent header across all screens
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, TouchTargetSize } from '@core/theme';

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  variant?: 'default' | 'emergency';
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightAction,
  variant = 'default',
}) => {
  const insets = useSafeAreaInsets();
  const isEmergency = variant === 'emergency';

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top + Spacing.sm },
        isEmergency && styles.emergencyContainer,
      ]}
    >
      <StatusBar
        barStyle={isEmergency ? 'light-content' : 'dark-content'}
        backgroundColor={isEmergency ? Colors.emergency : Colors.background}
      />
      <View style={styles.content}>
        {onBack && (
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Text style={[styles.backText, isEmergency && styles.emergencyText]}>
              ←
            </Text>
          </TouchableOpacity>
        )}
        <View style={[styles.titleContainer, !onBack && styles.titleNoBack]}>
          <Text
            style={[styles.title, isEmergency && styles.emergencyText]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle && (
            <Text
              style={[styles.subtitle, isEmergency && styles.emergencySubtitle]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          )}
        </View>
        {rightAction && <View style={styles.rightAction}>{rightAction}</View>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  emergencyContainer: {
    backgroundColor: Colors.emergency,
    borderBottomColor: Colors.emergency,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: TouchTargetSize.minimum,
    height: TouchTargetSize.minimum,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  backText: {
    fontSize: 28,
    color: Colors.text,
  },
  emergencyText: {
    color: Colors.textInverse,
  },
  titleContainer: {
    flex: 1,
  },
  titleNoBack: {
    marginLeft: 0,
  },
  title: {
    ...Typography.h3,
    color: Colors.text,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
  },
  emergencySubtitle: {
    color: Colors.textInverse,
    opacity: 0.8,
  },
  rightAction: {
    marginLeft: Spacing.md,
  },
});
