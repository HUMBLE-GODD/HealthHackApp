/**
 * Medicine Reminder Screen
 * Full medication management with reminders and compliance tracking
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { ScreenHeader, Card, Button, EmptyState } from '@presentation/components/common';
import { mockMedicines, mockReminders } from '@data/mock';

export const MedicineReminderScreen: React.FC = () => {
  const navigation = useNavigation();
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Get today's reminders
  const todayReminders = mockReminders;

  // Calculate overall compliance
  const overallCompliance = Math.round(
    mockMedicines.reduce((sum, med) => sum + med.compliance, 0) / mockMedicines.length
  );

  const getTimeIcon = (time: string) => {
    if (time.includes('AM')) return '🌅';
    if (time.includes('PM') && parseInt(time) < 6) return '☀️';
    return '🌙';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Medicine Reminders"
        onBack={() => navigation.goBack()}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Compliance Summary */}
        <View style={styles.section}>
          <Card style={styles.complianceCard}>
            <View style={styles.complianceHeader}>
              <Text style={styles.complianceTitle}>Today's Compliance</Text>
              <View style={[styles.complianceBadge, {
                backgroundColor: overallCompliance >= 80 ? Colors.success :
                                overallCompliance >= 60 ? Colors.warning : Colors.critical
              }]}>
                <Text style={styles.complianceBadgeText}>{overallCompliance}%</Text>
              </View>
            </View>
            <View style={styles.complianceBar}>
              <View style={[styles.complianceProgress, {
                width: `${overallCompliance}%`,
                backgroundColor: overallCompliance >= 80 ? Colors.success :
                                overallCompliance >= 60 ? Colors.warning : Colors.critical
              }]} />
            </View>
            <Text style={styles.complianceHint}>
              {overallCompliance >= 80 
                ? '✨ Great job! Keep up the good work.'
                : overallCompliance >= 60
                ? '⚠️ Try to improve your medication adherence.'
                : '🔔 Please take your medications on time.'}
            </Text>
          </Card>
        </View>

        {/* Today's Schedule */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
          
          {/* Morning */}
          <View style={styles.timeBlock}>
            <View style={styles.timeHeader}>
              <Text style={styles.timeIcon}>🌅</Text>
              <Text style={styles.timeLabel}>Morning</Text>
            </View>
            {mockMedicines.filter(m => m.timing.some(t => t.includes('AM'))).map((med) => (
              <Card key={med.id} style={styles.reminderCard}>
                <View style={styles.reminderContent}>
                  <View style={styles.reminderInfo}>
                    <Text style={styles.medicineName}>{med.name}</Text>
                    <Text style={styles.medicineDetails}>{med.dosage} • {med.instructions}</Text>
                    <Text style={styles.medicineTime}>
                      {med.timing.filter(t => t.includes('AM')).join(', ')}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={[styles.takeButton, styles.takeButtonDone]}
                    onPress={() => {/* TODO: Mark as taken */}}
                  >
                    <Text style={styles.takeButtonText}>✓ Taken</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </View>

          {/* Evening */}
          <View style={styles.timeBlock}>
            <View style={styles.timeHeader}>
              <Text style={styles.timeIcon}>🌙</Text>
              <Text style={styles.timeLabel}>Evening</Text>
            </View>
            {mockMedicines.filter(m => m.timing.some(t => t.includes('PM'))).map((med) => (
              <Card key={`eve-${med.id}`} style={styles.reminderCard}>
                <View style={styles.reminderContent}>
                  <View style={styles.reminderInfo}>
                    <Text style={styles.medicineName}>{med.name}</Text>
                    <Text style={styles.medicineDetails}>{med.dosage} • {med.instructions}</Text>
                    <Text style={styles.medicineTime}>
                      {med.timing.filter(t => t.includes('PM')).join(', ')}
                    </Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.takeButton}
                    onPress={() => {/* TODO: Mark as taken */}}
                  >
                    <Text style={styles.takeButtonTextPending}>Take Now</Text>
                  </TouchableOpacity>
                </View>
              </Card>
            ))}
          </View>
        </View>

        {/* All Medications */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>All Medications</Text>
          {mockMedicines.map((med) => (
            <Card key={`all-${med.id}`} style={styles.medicationCard}>
              <View style={styles.medHeader}>
                <View style={styles.medInfo}>
                  <Text style={styles.medName}>{med.name}</Text>
                  <Text style={styles.medGeneric}>{med.genericName}</Text>
                </View>
                <View style={[styles.categoryBadge, {
                  backgroundColor: med.category === 'Antidiabetic' ? Colors.warning :
                                  med.category === 'Antihypertensive' ? Colors.primary : Colors.success
                }]}>
                  <Text style={styles.categoryText}>{med.category}</Text>
                </View>
              </View>

              <View style={styles.medDetails}>
                <View style={styles.medDetail}>
                  <Text style={styles.detailLabel}>Dosage</Text>
                  <Text style={styles.detailValue}>{med.dosage}</Text>
                </View>
                <View style={styles.medDetail}>
                  <Text style={styles.detailLabel}>Frequency</Text>
                  <Text style={styles.detailValue}>{med.frequency}</Text>
                </View>
                <View style={styles.medDetail}>
                  <Text style={styles.detailLabel}>Remaining</Text>
                  <Text style={styles.detailValue}>{med.remainingDays} days</Text>
                </View>
              </View>

              <View style={styles.medTiming}>
                {med.timing.map((time, i) => (
                  <View key={i} style={styles.timeChip}>
                    <Text style={styles.timeChipIcon}>{getTimeIcon(time)}</Text>
                    <Text style={styles.timeChipText}>{time}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.complianceRow}>
                <Text style={styles.complianceLabel}>Compliance</Text>
                <View style={styles.miniBar}>
                  <View style={[styles.miniProgress, {
                    width: `${med.compliance}%`,
                    backgroundColor: med.compliance >= 80 ? Colors.success :
                                    med.compliance >= 60 ? Colors.warning : Colors.critical
                  }]} />
                </View>
                <Text style={styles.compliancePercent}>{med.compliance}%</Text>
              </View>
            </Card>
          ))}
        </View>

        {/* Refill Reminder */}
        <View style={styles.section}>
          <Card style={styles.refillCard}>
            <Text style={styles.refillIcon}>💊</Text>
            <View style={styles.refillInfo}>
              <Text style={styles.refillTitle}>Refill Reminder</Text>
              <Text style={styles.refillDesc}>
                {mockMedicines[0].name} needs refill in {mockMedicines[0].remainingDays} days
              </Text>
            </View>
            <Button title="Order" size="small" variant="outline" onPress={() => {}} />
          </Card>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  complianceCard: {
    backgroundColor: Colors.primary,
  },
  complianceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  complianceTitle: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  complianceBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.lg,
  },
  complianceBadgeText: {
    ...Typography.label,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  complianceBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  complianceProgress: {
    height: '100%',
    borderRadius: 4,
  },
  complianceHint: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Spacing.md,
  },
  timeBlock: {
    marginBottom: Spacing.lg,
  },
  timeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  timeIcon: {
    fontSize: 20,
    marginRight: Spacing.xs,
  },
  timeLabel: {
    ...Typography.label,
    color: Colors.text,
  },
  reminderCard: {
    marginBottom: Spacing.sm,
  },
  reminderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reminderInfo: {
    flex: 1,
  },
  medicineName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  medicineDetails: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  medicineTime: {
    ...Typography.caption,
    color: Colors.primary,
    marginTop: 4,
  },
  takeButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
  },
  takeButtonDone: {
    backgroundColor: Colors.success,
  },
  takeButtonText: {
    ...Typography.label,
    color: Colors.textInverse,
  },
  takeButtonTextPending: {
    ...Typography.label,
    color: Colors.textInverse,
  },
  medicationCard: {
    marginBottom: Spacing.md,
  },
  medHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  medInfo: {
    flex: 1,
  },
  medName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  medGeneric: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  categoryText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontSize: 10,
  },
  medDetails: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  medDetail: {
    flex: 1,
  },
  detailLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  detailValue: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '500',
    marginTop: 2,
  },
  medTiming: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  timeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  timeChipIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  timeChipText: {
    ...Typography.caption,
    color: Colors.text,
  },
  complianceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  complianceLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginRight: Spacing.sm,
  },
  miniBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 2,
    overflow: 'hidden',
  },
  miniProgress: {
    height: '100%',
    borderRadius: 2,
  },
  compliancePercent: {
    ...Typography.caption,
    color: Colors.text,
    fontWeight: '600',
    marginLeft: Spacing.sm,
    minWidth: 35,
    textAlign: 'right',
  },
  refillCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warningLight,
    borderWidth: 1,
    borderColor: Colors.warning,
  },
  refillIcon: {
    fontSize: 28,
    marginRight: Spacing.md,
  },
  refillInfo: {
    flex: 1,
  },
  refillTitle: {
    ...Typography.label,
    color: Colors.text,
  },
  refillDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
