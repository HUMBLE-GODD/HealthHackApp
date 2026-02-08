/**
 * Emergency Summary Card
 * TOP PRIORITY component - Always cached offline
 * Must load in under 1 second
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius, Shadow, FontSize } from '@core/theme';
import { EmergencyData } from '@data/store/slices/emergencySlice';

interface EmergencyCardProps {
  data: EmergencyData;
  onPress?: () => void;
  compact?: boolean;
}

export const EmergencyCard: React.FC<EmergencyCardProps> = ({
  data,
  onPress,
  compact = false,
}) => {
  const cardContent = (
    <>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.emergencyBadge}>
          <Text style={styles.emergencyBadgeText}>EMERGENCY</Text>
        </View>
        <Text style={styles.bloodGroup}>{data.bloodGroup}</Text>
      </View>

      {/* Patient Info */}
      <Text style={styles.patientName}>{data.patientName}</Text>
      <Text style={styles.patientAge}>{data.age} years old</Text>

      {/* Critical Info */}
      {!compact && (
        <>
          {/* Allergies - Critical */}
          {data.allergies.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>ALLERGIES</Text>
              <View style={styles.tagContainer}>
                {data.allergies.map((allergy, index) => (
                  <View key={index} style={styles.allergyTag}>
                    <Text style={styles.allergyText}>{allergy}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Current Medications */}
          {data.currentMedications.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>CURRENT MEDICATIONS</Text>
              {data.currentMedications.slice(0, 3).map((med, index) => (
                <Text key={index} style={styles.medicationText}>
                  • {med.name} - {med.dosage}
                </Text>
              ))}
              {data.currentMedications.length > 3 && (
                <Text style={styles.moreText}>
                  +{data.currentMedications.length - 3} more
                </Text>
              )}
            </View>
          )}

          {/* Chronic Conditions */}
          {data.chronicConditions.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>CONDITIONS</Text>
              <Text style={styles.conditionText}>
                {data.chronicConditions.join(', ')}
              </Text>
            </View>
          )}

          {/* Emergency Contact */}
          {data.emergencyContacts.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>EMERGENCY CONTACT</Text>
              <Text style={styles.contactName}>
                {data.emergencyContacts[0].name} ({data.emergencyContacts[0].relationship})
              </Text>
              <Text style={styles.contactPhone}>
                {data.emergencyContacts[0].phone}
              </Text>
            </View>
          )}
        </>
      )}

      {/* Last Updated */}
      <Text style={styles.lastUpdated}>
        Last updated: {new Date(data.lastUpdated).toLocaleDateString()}
      </Text>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={`Emergency card for ${data.patientName}`}
      >
        {cardContent}
      </TouchableOpacity>
    );
  }

  return (
    <View
      style={styles.card}
      accessibilityLabel={`Emergency information for ${data.patientName}`}
    >
      {cardContent}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.emergencyBackground,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 3,
    borderColor: Colors.emergency,
    ...Shadow.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  emergencyBadge: {
    backgroundColor: Colors.emergency,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  emergencyBadgeText: {
    color: Colors.textInverse,
    fontSize: FontSize.label,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bloodGroup: {
    fontSize: FontSize.h3,
    fontWeight: '700',
    color: Colors.emergency,
  },
  patientName: {
    ...Typography.h2,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  patientAge: {
    ...Typography.bodyLarge,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  section: {
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  sectionLabel: {
    fontSize: FontSize.caption,
    fontWeight: '700',
    color: Colors.textMuted,
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  allergyTag: {
    backgroundColor: Colors.critical,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.sm,
  },
  allergyText: {
    color: Colors.textInverse,
    fontSize: FontSize.label,
    fontWeight: '600',
  },
  medicationText: {
    ...Typography.body,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  moreText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
  },
  conditionText: {
    ...Typography.body,
    color: Colors.text,
  },
  contactName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  contactPhone: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  lastUpdated: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: Spacing.md,
    textAlign: 'right',
  },
});
