/**
 * Patient Dashboard Screen
 * Premium dashboard with all feature cards
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@data/store';
import { cacheEmergencyData } from '@data/store/slices/emergencySlice';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { Button, Card, DashboardCard } from '@presentation/components/common';
import { EmergencyCard } from '@presentation/components/emergency';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';
import { mockEmergencyData, mockAIInsights, mockMedicines, mockReports } from '@data/mock';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList>;

export const PatientDashboardScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch();
  const emergencyData = useSelector((state: RootState) => state.emergency.data);
  const [refreshing, setRefreshing] = useState(false);

  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  useEffect(() => {
    // Cache emergency data on mount for offline access
    if (!emergencyData) {
      dispatch(cacheEmergencyData(mockEmergencyData as any));
    }
  }, [dispatch, emergencyData]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // TODO: Implement actual data refresh when backend is ready
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  // Calculate stats
  const pendingReminders = mockMedicines.filter(m => m.remainingDays < 7).length;
  const abnormalReports = mockReports.filter(r => r.hasAbnormal).length;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{emergencyData?.patientName || 'Patient'}</Text>
          </View>
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>
              {mockAIInsights.overallHealth}
            </Text>
          </View>
        </View>

        {/* Emergency Card - TOP PRIORITY */}
        {emergencyData && (
          <View style={styles.section}>
            <EmergencyCard
              data={emergencyData}
              onPress={() => navigation.navigate('Emergency')}
              compact
            />
          </View>
        )}

        {/* AI Health Summary Banner */}
        <View style={styles.section}>
          <Card
            style={styles.aiBanner}
            onPress={() => navigation.navigate('AISummary', { prescriptionId: 'latest' })}
          >
            <View style={styles.aiBannerContent}>
              <Text style={styles.aiBannerIcon}>🤖</Text>
              <View style={styles.aiBannerText}>
                <Text style={styles.aiBannerTitle}>AI Health Summary</Text>
                <Text style={styles.aiBannerDesc} numberOfLines={2}>
                  {mockAIInsights.summary}
                </Text>
              </View>
            </View>
            <Text style={styles.aiDisclaimer}>AI-assisted • Tap to view details</Text>
          </Card>
        </View>

        {/* Quick Actions Grid */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Health Services</Text>
            <Button
              title="See All →"
              variant="ghost"
              size="small"
              onPress={() => navigation.navigate('MyHealthHub')}
              textStyle={styles.seeAllText}
            />
          </View>
          
          <View style={styles.cardGrid}>
            <DashboardCard
              icon="📄"
              title="Upload Prescription"
              description="Scan & digitize prescriptions"
              onPress={() => navigation.navigate('PrescriptionUpload')}
              variant="primary"
            />
            <DashboardCard
              icon="💊"
              title="Medicines"
              description="Track your medications"
              onPress={() => navigation.navigate('MainTabs', { screen: 'Medicines' } as any)}
              badge={pendingReminders > 0 ? pendingReminders : undefined}
            />
            <DashboardCard
              icon="📊"
              title="Reports"
              description="Lab tests & health data"
              onPress={() => navigation.navigate('Reports')}
              badge={abnormalReports > 0 ? abnormalReports : undefined}
              variant={abnormalReports > 0 ? 'warning' : 'default'}
            />
            <DashboardCard
              icon="📅"
              title="Timeline"
              description="Your health journey"
              onPress={() => navigation.navigate('MainTabs', { screen: 'Timeline' } as any)}
            />
          </View>
        </View>

        {/* Communication Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connect with Doctors</Text>
          <View style={styles.cardGrid}>
            <DashboardCard
              icon="💬"
              title="Chat"
              description="Message your doctor"
              onPress={() => navigation.navigate('MainTabs', { screen: 'Chat' } as any)}
              compact
            />
            <DashboardCard
              icon="📹"
              title="Video Call"
              description="Consult online"
              onPress={() => navigation.navigate('VideoCall', { 
                conversationId: 'demo', 
                doctorName: 'Dr. Anil Sharma' 
              })}
              compact
            />
          </View>
        </View>

        {/* More Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>More Features</Text>
          <View style={styles.cardGrid}>
            <DashboardCard
              icon="👨‍👩‍👧"
              title="Family Access"
              description="Manage permissions"
              onPress={() => navigation.navigate('FamilyAccess')}
              compact
            />
            <DashboardCard
              icon="📱"
              title="Share QR"
              description="Quick doctor access"
              onPress={() => navigation.navigate('QRGenerate')}
              compact
            />
          </View>
        </View>

        {/* Current Medications Quick View */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Medications</Text>
            <Button
              title="View All"
              variant="ghost"
              size="small"
              onPress={() => navigation.navigate('MainTabs', { screen: 'Medicines' } as any)}
              textStyle={styles.seeAllText}
            />
          </View>
          {mockMedicines.slice(0, 3).map((med) => (
            <Card key={med.id} variant="outlined" style={styles.medicationCard}>
              <View style={styles.medicationInfo}>
                <Text style={styles.medicationName}>{med.name}</Text>
                <Text style={styles.medicationDetails}>
                  {med.dosage} • {med.frequency}
                </Text>
              </View>
              <View style={[
                styles.complianceBadge,
                { backgroundColor: med.compliance >= 90 ? Colors.success : 
                                   med.compliance >= 70 ? Colors.warning : Colors.critical }
              ]}>
                <Text style={styles.complianceText}>{med.compliance}%</Text>
              </View>
            </Card>
          ))}
        </View>

        {/* AI Disclaimer */}
        <View style={styles.disclaimer}>
          <Text style={styles.disclaimerText}>
            ⚕️ AI-assisted analysis is for informational purposes only. 
            Always consult your doctor for medical decisions.
          </Text>
        </View>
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
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.8)',
  },
  userName: {
    ...Typography.h2,
    color: Colors.textInverse,
  },
  headerBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
  },
  headerBadgeText: {
    ...Typography.label,
    color: Colors.textInverse,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h4,
    color: Colors.text,
  },
  seeAllText: {
    color: Colors.primary,
    fontSize: 14,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  aiBanner: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
    borderWidth: 1,
  },
  aiBannerContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  aiBannerIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  aiBannerText: {
    flex: 1,
  },
  aiBannerTitle: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  aiBannerDesc: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Spacing.xs,
    lineHeight: 20,
  },
  aiDisclaimer: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.7)',
    marginTop: Spacing.sm,
    textAlign: 'right',
  },
  medicationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  medicationInfo: {
    flex: 1,
  },
  medicationName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  medicationDetails: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  complianceBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    marginLeft: Spacing.md,
  },
  complianceText: {
    ...Typography.label,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  disclaimer: {
    margin: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.md,
  },
  disclaimerText: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
});
