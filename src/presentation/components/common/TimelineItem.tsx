/**
 * Timeline Item Component
 * Displays a single event in the health timeline
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';

interface TimelineItemProps {
  icon: string;
  title: string;
  description: string;
  date: string;
  severity?: 'info' | 'success' | 'warning' | 'critical';
  isLast?: boolean;
  onPress?: () => void;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  icon,
  title,
  description,
  date,
  severity = 'info',
  isLast = false,
  onPress,
}) => {
  const getSeverityColor = () => {
    switch (severity) {
      case 'success':
        return Colors.success;
      case 'warning':
        return Colors.warning;
      case 'critical':
        return Colors.critical;
      default:
        return Colors.primary;
    }
  };

  const severityColor = getSeverityColor();

  const content = (
    <View style={styles.container}>
      {/* Timeline connector */}
      <View style={styles.connectorContainer}>
        <View style={[styles.dot, { backgroundColor: severityColor }]}>
          <Text style={styles.icon}>{icon}</Text>
        </View>
        {!isLast && <View style={styles.line} />}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <View style={[styles.card, { borderLeftColor: severityColor }]}>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    minHeight: 100,
  },
  connectorContainer: {
    width: 50,
    alignItems: 'center',
  },
  dot: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  icon: {
    fontSize: 18,
  },
  line: {
    position: 'absolute',
    top: 40,
    bottom: 0,
    width: 2,
    backgroundColor: Colors.borderLight,
  },
  content: {
    flex: 1,
    paddingLeft: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  card: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderLeftWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  date: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
