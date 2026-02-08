/**
 * Medicine List Screen
 * Enhanced medication list with tracking
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { ScreenHeader, Card, Button } from '@presentation/components/common';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';
import { mockMedicines } from '@data/mock';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList>;

export const MedicineListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const overallCompliance = Math.round(
    mockMedicines.reduce((sum, med) => sum + med.compliance, 0) / mockMedicines.length
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="My Medications"
        rightAction={
          <TouchableOpacity onPress={() => navigation.navigate('MedicineReminder')}>
            <Text style={{ fontSize: 24 }}>⏰</Text>
          </TouchableOpacity>
        }
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Compliance Banner */}
        <View style={styles.section}>
          <Card style={styles.complianceCard}>
            <View style={styles.complianceContent}>
              <View style={styles.complianceCircle}>
                <Text style={styles.compliancePercent}>{overallCompliance}%</Text>
                <Text style={styles.complianceLabel}>Compliance</Text>
              </View>
              <View style={styles.complianceInfo}>
                <Text style={styles.complianceTitle}>
                  {overallCompliance >= 80 ? 'Great Job! 🎉' : 'Keep Going! 💪'}
                </Text>
                <Text style={styles.complianceDesc}>
                  {overallCompliance >= 80 
                    ? 'Your medication adherence is excellent. Keep it up!'
                    : 'Try to take your medications on time for better health outcomes.'}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('MedicineReminder')}
            >
              <Text style={styles.quickActionIcon}>⏰</Text>
              <Text style={styles.quickActionLabel}>Reminders</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Text style={styles.quickActionIcon}>📊</Text>
              <Text style={styles.quickActionLabel}>History</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Text style={styles.quickActionIcon}>➕</Text>
              <Text style={styles.quickActionLabel}>Add Med</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Medications List */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Medications</Text>
          {mockMedicines.map(med => (
            <Card key={med.id} style={styles.medicationCard}>
              <View style={styles.medHeader}>
                <View style={[styles.medIcon, {
                  backgroundColor: med.category === 'Antidiabetic' ? Colors.warningLight :
                                  med.category === 'Antihypertensive' ? Colors.primaryLight : 
                                  Colors.successLight,
                }]}>
                  <Text style={styles.medIconText}>💊</Text>
                </View>
                <View style={styles.medInfo}>
                  <Text style={styles.medName}>{med.name}</Text>
                  <Text style={styles.medGeneric}>{med.genericName}</Text>
                </View>
                <View style={[styles.complianceBadge, {
                  backgroundColor: med.compliance >= 80 ? Colors.success :
                                  med.compliance >= 60 ? Colors.warning : Colors.critical,
                }]}>
                  <Text style={styles.badgeText}>{med.compliance}%</Text>
                </View>
              </View>

              <View style={styles.medDetails}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Dosage</Text>
                  <Text style={styles.detailValue}>{med.dosage}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Frequency</Text>
                  <Text style={styles.detailValue}>{med.frequency}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Remaining</Text>
                  <Text style={[styles.detailValue, med.remainingDays < 7 && styles.warningText]}>
                    {med.remainingDays} days
                  </Text>
                </View>
              </View>

              <View style={styles.medTiming}>
                <Text style={styles.timingLabel}>Schedule:</Text>
                {med.timing.map((time, i) => (
                  <View key={i} style={styles.timeChip}>
                    <Text style={styles.timeChipText}>{time}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.medInstructions}>
                <Text style={styles.instructionsIcon}>ℹ️</Text>
                <Text style={styles.instructionsText}>{med.instructions}</Text>
              </View>
            </Card>
          ))}
        </View>

        {/* Prescribing Doctor */}
        <View style={styles.section}>
          <Card style={styles.doctorCard}>
            <View style={styles.doctorInfo}>
              <View style={styles.doctorAvatar}>
                <Text style={styles.doctorAvatarText}>A</Text>
              </View>
              <View style={styles.doctorDetails}>
                <Text style={styles.doctorName}>Prescribed by</Text>
                <Text style={styles.doctorTitle}>{mockMedicines[0].prescribedBy}</Text>
                <Text style={styles.prescribedDate}>
                  on {new Date(mockMedicines[0].prescribedDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
              </View>
            </View>
            <Button title="Contact" size="small" variant="outline" onPress={() => {}} />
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
  complianceContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  complianceCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  compliancePercent: {
    ...Typography.h3,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  complianceLabel: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.8)',
    fontSize: 10,
  },
  complianceInfo: {
    flex: 1,
  },
  complianceTitle: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  complianceDesc: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Spacing.xs,
    lineHeight: 18,
  },
  quickActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  quickAction: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadow.sm,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  quickActionLabel: {
    ...Typography.caption,
    color: Colors.text,
  },
  medicationCard: {
    marginBottom: Spacing.md,
  },
  medHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  medIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  medIconText: {
    fontSize: 24,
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
  complianceBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  badgeText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  medDetails: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  detailItem: {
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
  warningText: {
    color: Colors.warning,
  },
  medTiming: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  timingLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginRight: Spacing.sm,
  },
  timeChip: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.xs,
  },
  timeChipText: {
    ...Typography.caption,
    color: Colors.text,
  },
  medInstructions: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
  },
  instructionsIcon: {
    fontSize: 14,
    marginRight: Spacing.xs,
  },
  instructionsText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    flex: 1,
  },
  doctorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  doctorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  doctorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  doctorAvatarText: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  doctorDetails: {
    flex: 1,
  },
  doctorName: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  doctorTitle: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  prescribedDate: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
