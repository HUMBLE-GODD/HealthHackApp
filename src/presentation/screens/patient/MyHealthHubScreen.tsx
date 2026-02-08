/**
 * My Health Hub Screen
 * Full Feature Control Center with all health management sections
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { Card, ScreenHeader, TimelineItem, Button } from '@presentation/components/common';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';
import {
  mockEmergencyData,
  mockMedicines,
  mockReports,
  mockAIInsights,
  mockTimelineEvents,
  mockFamilyMembers,
  mockPrescriptions,
} from '@data/mock';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList>;

// Section Header Component
const SectionHeader: React.FC<{
  icon: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ icon, title, subtitle, actionLabel, onAction }) => (
  <View style={styles.sectionHeader}>
    <View style={styles.sectionHeaderLeft}>
      <Text style={styles.sectionIcon}>{icon}</Text>
      <View>
        <Text style={styles.sectionTitle}>{title}</Text>
        {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
      </View>
    </View>
    {actionLabel && onAction && (
      <TouchableOpacity onPress={onAction}>
        <Text style={styles.sectionAction}>{actionLabel}</Text>
      </TouchableOpacity>
    )}
  </View>
);

export const MyHealthHubScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // TODO: Implement actual refresh when backend is ready
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="My Health Hub"
        onBack={() => navigation.goBack()}
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Emergency Summary */}
        <View style={styles.section}>
          <SectionHeader
            icon="🚨"
            title="Emergency Summary"
            subtitle="Offline-ready critical info"
            actionLabel="Edit"
            onAction={() => navigation.navigate('Emergency')}
          />
          <Card style={styles.emergencyCard}>
            <View style={styles.emergencyGrid}>
              <View style={styles.emergencyItem}>
                <Text style={styles.emergencyLabel}>Blood Group</Text>
                <Text style={styles.emergencyValue}>{mockEmergencyData.bloodGroup}</Text>
              </View>
              <View style={styles.emergencyItem}>
                <Text style={styles.emergencyLabel}>Allergies</Text>
                <Text style={styles.emergencyValue}>{mockEmergencyData.allergies.length} known</Text>
              </View>
              <View style={styles.emergencyItem}>
                <Text style={styles.emergencyLabel}>Medications</Text>
                <Text style={styles.emergencyValue}>{mockEmergencyData.currentMedications.length} active</Text>
              </View>
              <View style={styles.emergencyItem}>
                <Text style={styles.emergencyLabel}>Conditions</Text>
                <Text style={styles.emergencyValue}>{mockEmergencyData.chronicConditions.length} chronic</Text>
              </View>
            </View>
            <View style={styles.emergencyAllergies}>
              <Text style={styles.emergencySubLabel}>Allergies: </Text>
              <Text style={styles.emergencySubValue}>{mockEmergencyData.allergies.join(', ')}</Text>
            </View>
          </Card>
        </View>

        {/* 2. Medical Records */}
        <View style={styles.section}>
          <SectionHeader
            icon="📋"
            title="Medical Records"
            subtitle="Prescriptions, Lab Reports, Scans"
            actionLabel="View All"
            onAction={() => navigation.navigate('Reports')}
          />
          <View style={styles.recordsGrid}>
            <TouchableOpacity style={styles.recordCard} onPress={() => navigation.navigate('PrescriptionUpload')}>
              <Text style={styles.recordIcon}>📄</Text>
              <Text style={styles.recordTitle}>Prescriptions</Text>
              <Text style={styles.recordCount}>{mockPrescriptions.length} files</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.recordCard} onPress={() => navigation.navigate('Reports')}>
              <Text style={styles.recordIcon}>🔬</Text>
              <Text style={styles.recordTitle}>Lab Reports</Text>
              <Text style={styles.recordCount}>{mockReports.length} files</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.recordCard} onPress={() => navigation.navigate('Reports')}>
              <Text style={styles.recordIcon}>📷</Text>
              <Text style={styles.recordTitle}>Scans</Text>
              <Text style={styles.recordCount}>1 file</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. AI Health Insights */}
        <View style={styles.section}>
          <SectionHeader
            icon="🤖"
            title="AI Health Insights"
            subtitle="AI-assisted analysis"
            actionLabel="Details"
            onAction={() => navigation.navigate('AISummary', { prescriptionId: 'latest' })}
          />
          <Card style={styles.aiCard}>
            <View style={styles.aiHeader}>
              <View style={[styles.aiBadge, { backgroundColor: 
                mockAIInsights.riskLevel === 'Low' ? Colors.success :
                mockAIInsights.riskLevel === 'Moderate' ? Colors.warning : Colors.critical
              }]}>
                <Text style={styles.aiBadgeText}>{mockAIInsights.riskLevel} Risk</Text>
              </View>
            </View>
            {mockAIInsights.insights.slice(0, 2).map((insight, index) => (
              <View key={insight.id} style={styles.aiInsight}>
                <Text style={styles.aiInsightIcon}>
                  {insight.type === 'warning' ? '⚠️' : 'ℹ️'}
                </Text>
                <View style={styles.aiInsightContent}>
                  <Text style={styles.aiInsightTitle}>{insight.title}</Text>
                  <Text style={styles.aiInsightDesc} numberOfLines={2}>{insight.description}</Text>
                </View>
              </View>
            ))}
            <Text style={styles.aiDisclaimer}>
              ⚕️ AI-assisted analysis. Consult your doctor.
            </Text>
          </Card>
        </View>

        {/* 4. Medication Manager */}
        <View style={styles.section}>
          <SectionHeader
            icon="💊"
            title="Medication Manager"
            subtitle="Schedule & reminders"
            actionLabel="Manage"
            onAction={() => navigation.navigate('MedicineReminder')}
          />
          {mockMedicines.slice(0, 3).map((med) => (
            <Card key={med.id} style={styles.medCard}>
              <View style={styles.medHeader}>
                <View>
                  <Text style={styles.medName}>{med.name}</Text>
                  <Text style={styles.medDosage}>{med.dosage} • {med.frequency}</Text>
                </View>
                <View style={[styles.complianceBadge, {
                  backgroundColor: med.compliance >= 90 ? Colors.success :
                                  med.compliance >= 70 ? Colors.warning : Colors.critical
                }]}>
                  <Text style={styles.complianceText}>{med.compliance}%</Text>
                </View>
              </View>
              <View style={styles.medTiming}>
                {med.timing.map((time, i) => (
                  <View key={i} style={styles.timeChip}>
                    <Text style={styles.timeChipText}>{time}</Text>
                  </View>
                ))}
              </View>
            </Card>
          ))}
        </View>

        {/* 5. Doctor Connect */}
        <View style={styles.section}>
          <SectionHeader
            icon="👨‍⚕️"
            title="Doctor Connect"
            subtitle="Chat / Audio / Video"
          />
          <View style={styles.connectGrid}>
            <TouchableOpacity 
              style={[styles.connectCard, { backgroundColor: Colors.primary }]}
              onPress={() => navigation.navigate('MainTabs', { screen: 'Chat' } as any)}
            >
              <Text style={styles.connectIcon}>💬</Text>
              <Text style={styles.connectTitle}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.connectCard, { backgroundColor: Colors.success }]}
              onPress={() => navigation.navigate('VideoCall', { conversationId: 'demo', doctorName: 'Dr. Anil Sharma' })}
            >
              <Text style={styles.connectIcon}>📹</Text>
              <Text style={styles.connectTitle}>Video</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.connectCard, { backgroundColor: Colors.warning }]}
              onPress={() => {/* TODO: Implement audio call */}}
            >
              <Text style={styles.connectIcon}>📞</Text>
              <Text style={styles.connectTitle}>Audio</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 6. Health Timeline */}
        <View style={styles.section}>
          <SectionHeader
            icon="📅"
            title="Health Timeline"
            subtitle="Your health journey"
            actionLabel="Full Timeline"
            onAction={() => navigation.navigate('MainTabs', { screen: 'Timeline' } as any)}
          />
          <Card style={styles.timelineCard}>
            {mockTimelineEvents.slice(0, 3).map((event, index) => (
              <TimelineItem
                key={event.id}
                icon={event.icon}
                title={event.title}
                description={event.description}
                date={event.date}
                severity={event.severity as any}
                isLast={index === 2}
              />
            ))}
          </Card>
        </View>

        {/* 7. Diet & Lifestyle */}
        <View style={styles.section}>
          <SectionHeader
            icon="🥗"
            title="Diet & Lifestyle"
            subtitle="Indian diet friendly"
            actionLabel="View Plan"
            onAction={() => navigation.navigate('AISummary', { prescriptionId: 'diet' })}
          />
          <Card style={styles.dietCard}>
            <Text style={styles.dietTitle}>Today's Recommendations</Text>
            <View style={styles.dietGrid}>
              <View style={styles.dietItem}>
                <Text style={styles.dietEmoji}>🌅</Text>
                <Text style={styles.dietLabel}>Breakfast</Text>
                <Text style={styles.dietValue}>{mockAIInsights.dietSuggestions.breakfast[0]}</Text>
              </View>
              <View style={styles.dietItem}>
                <Text style={styles.dietEmoji}>☀️</Text>
                <Text style={styles.dietLabel}>Lunch</Text>
                <Text style={styles.dietValue}>{mockAIInsights.dietSuggestions.lunch[0]}</Text>
              </View>
            </View>
            <View style={styles.dietAvoid}>
              <Text style={styles.dietAvoidLabel}>⚠️ Avoid: </Text>
              <Text style={styles.dietAvoidValue}>
                {mockAIInsights.dietSuggestions.avoid.slice(0, 2).join(', ')}
              </Text>
            </View>
          </Card>
        </View>

        {/* 8. Family Access & Permissions */}
        <View style={styles.section}>
          <SectionHeader
            icon="👨‍👩‍👧"
            title="Family Access"
            subtitle="Manage permissions"
            actionLabel="Manage"
            onAction={() => navigation.navigate('FamilyAccess')}
          />
          <Card style={styles.familyCard}>
            {mockFamilyMembers.map((member) => (
              <View key={member.id} style={styles.familyMember}>
                <View style={styles.familyAvatar}>
                  <Text style={styles.familyAvatarText}>
                    {member.name.charAt(0)}
                  </Text>
                </View>
                <View style={styles.familyInfo}>
                  <Text style={styles.familyName}>{member.name}</Text>
                  <Text style={styles.familyRole}>{member.relationship}</Text>
                </View>
                <View style={[styles.accessBadge, {
                  backgroundColor: member.accessLevel === 'full' ? Colors.success : Colors.warning
                }]}>
                  <Text style={styles.accessBadgeText}>
                    {member.accessLevel === 'full' ? 'Full' : 'Limited'}
                  </Text>
                </View>
              </View>
            ))}
          </Card>
        </View>

        {/* 9. Reports & Export */}
        <View style={styles.section}>
          <SectionHeader
            icon="📤"
            title="Reports & Export"
            subtitle="PDF / Share"
          />
          <View style={styles.exportGrid}>
            <TouchableOpacity style={styles.exportCard}>
              <Text style={styles.exportIcon}>📄</Text>
              <Text style={styles.exportLabel}>Export PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exportCard} onPress={() => navigation.navigate('QRGenerate')}>
              <Text style={styles.exportIcon}>📱</Text>
              <Text style={styles.exportLabel}>Share QR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.exportCard}>
              <Text style={styles.exportIcon}>📧</Text>
              <Text style={styles.exportLabel}>Email Report</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 10. Privacy & Security */}
        <View style={styles.section}>
          <SectionHeader
            icon="🔒"
            title="Privacy & Security"
            subtitle="Your data protection status"
          />
          <Card style={styles.privacyCard}>
            <View style={styles.privacyItem}>
              <Text style={styles.privacyIcon}>🔐</Text>
              <View style={styles.privacyInfo}>
                <Text style={styles.privacyLabel}>Data Encryption</Text>
                <Text style={styles.privacyStatus}>End-to-end encrypted</Text>
              </View>
              <Text style={styles.privacyCheck}>✅</Text>
            </View>
            <View style={styles.privacyItem}>
              <Text style={styles.privacyIcon}>☁️</Text>
              <View style={styles.privacyInfo}>
                <Text style={styles.privacyLabel}>Cloud Sync</Text>
                <Text style={styles.privacyStatus}>Last synced just now</Text>
              </View>
              <Text style={styles.privacyCheck}>✅</Text>
            </View>
            <View style={styles.privacyItem}>
              <Text style={styles.privacyIcon}>📱</Text>
              <View style={styles.privacyInfo}>
                <Text style={styles.privacyLabel}>Biometric Lock</Text>
                <Text style={styles.privacyStatus}>Enabled</Text>
              </View>
              <Text style={styles.privacyCheck}>✅</Text>
            </View>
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
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionIcon: {
    fontSize: 24,
    marginRight: Spacing.sm,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.text,
  },
  sectionSubtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  sectionAction: {
    ...Typography.label,
    color: Colors.primary,
  },
  // Emergency Section
  emergencyCard: {
    backgroundColor: Colors.emergencyBackground,
    borderWidth: 1,
    borderColor: Colors.critical,
  },
  emergencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  emergencyItem: {
    width: '50%',
    marginBottom: Spacing.md,
  },
  emergencyLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  emergencyValue: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '700',
  },
  emergencyAllergies: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  emergencySubLabel: {
    ...Typography.caption,
    color: Colors.critical,
    fontWeight: '600',
  },
  emergencySubValue: {
    ...Typography.caption,
    color: Colors.text,
    flex: 1,
  },
  // Records Section
  recordsGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  recordCard: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadow.sm,
  },
  recordIcon: {
    fontSize: 28,
    marginBottom: Spacing.xs,
  },
  recordTitle: {
    ...Typography.label,
    color: Colors.text,
    textAlign: 'center',
  },
  recordCount: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  // AI Section
  aiCard: {
    backgroundColor: Colors.background,
  },
  aiHeader: {
    marginBottom: Spacing.md,
  },
  aiBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  aiBadgeText: {
    ...Typography.label,
    color: Colors.textInverse,
    fontSize: 12,
  },
  aiInsight: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  aiInsightIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  aiInsightContent: {
    flex: 1,
  },
  aiInsightTitle: {
    ...Typography.label,
    color: Colors.text,
    marginBottom: 2,
  },
  aiInsightDesc: {
    ...Typography.caption,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  aiDisclaimer: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  // Medication Section
  medCard: {
    marginBottom: Spacing.sm,
  },
  medHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  medName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  medDosage: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  complianceBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  complianceText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  medTiming: {
    flexDirection: 'row',
    marginTop: Spacing.sm,
    gap: Spacing.xs,
  },
  timeChip: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  timeChipText: {
    ...Typography.caption,
    color: Colors.text,
  },
  // Connect Section
  connectGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  connectCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    ...Shadow.sm,
  },
  connectIcon: {
    fontSize: 28,
    marginBottom: Spacing.xs,
  },
  connectTitle: {
    ...Typography.label,
    color: Colors.textInverse,
  },
  // Timeline Section
  timelineCard: {
    paddingTop: Spacing.sm,
  },
  // Diet Section
  dietCard: {},
  dietTitle: {
    ...Typography.label,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  dietGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  dietItem: {
    flex: 1,
  },
  dietEmoji: {
    fontSize: 20,
    marginBottom: Spacing.xs,
  },
  dietLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  dietValue: {
    ...Typography.body,
    color: Colors.text,
    marginTop: 2,
  },
  dietAvoid: {
    flexDirection: 'row',
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  dietAvoidLabel: {
    ...Typography.caption,
    color: Colors.warning,
    fontWeight: '600',
  },
  dietAvoidValue: {
    ...Typography.caption,
    color: Colors.text,
    flex: 1,
  },
  // Family Section
  familyCard: {},
  familyMember: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  familyAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  familyAvatarText: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  familyInfo: {
    flex: 1,
  },
  familyName: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  familyRole: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  accessBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  accessBadgeText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  // Export Section
  exportGrid: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  exportCard: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  exportIcon: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  exportLabel: {
    ...Typography.caption,
    color: Colors.text,
  },
  // Privacy Section
  privacyCard: {},
  privacyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  privacyIcon: {
    fontSize: 20,
    marginRight: Spacing.md,
  },
  privacyInfo: {
    flex: 1,
  },
  privacyLabel: {
    ...Typography.body,
    color: Colors.text,
  },
  privacyStatus: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  privacyCheck: {
    fontSize: 16,
  },
  bottomPadding: {
    height: Spacing.xl,
  },
});
