/**
 * Doctor Screens
 * Enhanced UI for doctor dashboard and patient management
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { ScreenHeader, Card, Button, EmptyState } from '@presentation/components/common';
import { mockDoctorPatients, mockDoctorStats } from '@data/mock';

// Doctor Dashboard Screen
export const DoctorDashboardScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.doctorName}>Dr. Anil Sharma</Text>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <Text style={styles.profileButtonText}>A</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Cards */}
        <View style={styles.section}>
          <View style={styles.statsGrid}>
            <View style={[styles.statCard, { backgroundColor: Colors.primary }]}>
              <Text style={styles.statIcon}>👥</Text>
              <Text style={styles.statNumber}>{mockDoctorStats.totalPatients}</Text>
              <Text style={styles.statLabel}>Total Patients</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors.success }]}>
              <Text style={styles.statIcon}>📅</Text>
              <Text style={styles.statNumber}>{mockDoctorStats.appointmentsToday}</Text>
              <Text style={styles.statLabel}>Today's Appointments</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors.warning }]}>
              <Text style={styles.statIcon}>📋</Text>
              <Text style={styles.statNumber}>{mockDoctorStats.pendingReports}</Text>
              <Text style={styles.statLabel}>Pending Reports</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors.critical }]}>
              <Text style={styles.statIcon}>💬</Text>
              <Text style={styles.statNumber}>{mockDoctorStats.messagesUnread}</Text>
              <Text style={styles.statLabel}>Unread Messages</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => navigation.navigate('QRScan')}
            >
              <Text style={styles.quickActionIcon}>📱</Text>
              <Text style={styles.quickActionLabel}>Scan Patient QR</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Text style={styles.quickActionIcon}>📝</Text>
              <Text style={styles.quickActionLabel}>New Prescription</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <Text style={styles.quickActionIcon}>📞</Text>
              <Text style={styles.quickActionLabel}>Call Patient</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Today's Appointments */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Appointments</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {mockDoctorStats.upcomingAppointments.map((apt, index) => (
            <Card key={index} style={styles.appointmentCard}>
              <View style={styles.appointmentTime}>
                <Text style={styles.appointmentTimeText}>{apt.time}</Text>
              </View>
              <View style={styles.appointmentInfo}>
                <Text style={styles.appointmentPatient}>{apt.patientName}</Text>
                <Text style={styles.appointmentType}>{apt.type}</Text>
              </View>
              <TouchableOpacity style={styles.startButton}>
                <Text style={styles.startButtonText}>Start</Text>
              </TouchableOpacity>
            </Card>
          ))}
        </View>

        {/* Critical Patients */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Needs Attention</Text>
            <TouchableOpacity onPress={() => navigation.navigate('PatientList')}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>
          {mockDoctorPatients
            .filter(p => p.riskLevel === 'high')
            .map((patient) => (
              <Card 
                key={patient.id} 
                style={styles.criticalCard}
                onPress={() => navigation.navigate('PatientDetail', { patientId: patient.id })}
              >
                <View style={styles.patientHeader}>
                  <View style={styles.patientAvatar}>
                    <Text style={styles.avatarText}>{patient.name.charAt(0)}</Text>
                  </View>
                  <View style={styles.patientInfo}>
                    <Text style={styles.patientName}>{patient.name}</Text>
                    <Text style={styles.patientCondition}>{patient.condition}</Text>
                  </View>
                  <View style={styles.riskBadge}>
                    <Text style={styles.riskBadgeText}>High Risk</Text>
                  </View>
                </View>
                <View style={styles.patientMeta}>
                  <Text style={styles.metaText}>Last visit: {patient.lastVisit}</Text>
                  <Text style={styles.metaText}>Next: {patient.nextAppointment}</Text>
                </View>
              </Card>
            ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

// Patient List Screen
export const PatientListScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return Colors.critical;
      case 'moderate': return Colors.warning;
      default: return Colors.success;
    }
  };

  const renderPatient = ({ item }: { item: typeof mockDoctorPatients[0] }) => (
    <TouchableOpacity
      style={styles.patientCard}
      onPress={() => navigation.navigate('PatientDetail', { patientId: item.id })}
    >
      <View style={styles.patientAvatar}>
        <Text style={styles.avatarText}>{item.name.charAt(0)}</Text>
      </View>
      <View style={styles.patientListInfo}>
        <Text style={styles.patientName}>{item.name}</Text>
        <Text style={styles.patientCondition}>{item.condition}</Text>
        <Text style={styles.patientMeta}>
          {item.age} years • {item.gender} • Last visit: {item.lastVisit}
        </Text>
      </View>
      <View style={[styles.riskDot, { backgroundColor: getRiskColor(item.riskLevel) }]} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Patients" onBack={() => navigation.goBack()} />
      
      <FlatList
        data={mockDoctorPatients}
        renderItem={renderPatient}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="👥"
            title="No Patients"
            description="Your patients will appear here"
          />
        }
      />
    </SafeAreaView>
  );
};

// Patient Detail Screen
export const PatientDetailScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const patient = mockDoctorPatients[0]; // Mock data

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader 
        title="Patient Details" 
        onBack={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Patient Header */}
        <View style={styles.section}>
          <Card style={styles.patientDetailCard}>
            <View style={styles.detailHeader}>
              <View style={styles.largeAvatar}>
                <Text style={styles.largeAvatarText}>{patient.name.charAt(0)}</Text>
              </View>
              <View style={styles.detailInfo}>
                <Text style={styles.detailName}>{patient.name}</Text>
                <Text style={styles.detailMeta}>{patient.age} years • {patient.gender}</Text>
                <View style={[styles.statusTag, {
                  backgroundColor: patient.status === 'stable' ? Colors.successLight :
                                  patient.status === 'needs_attention' ? Colors.warningLight : Colors.primaryLight
                }]}>
                  <Text style={[styles.statusTagText, {
                    color: patient.status === 'stable' ? Colors.success :
                           patient.status === 'needs_attention' ? Colors.warning : Colors.primary
                  }]}>
                    {patient.status === 'stable' ? 'Stable' :
                     patient.status === 'needs_attention' ? 'Needs Attention' : 'Improving'}
                  </Text>
                </View>
              </View>
            </View>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={styles.detailActions}>
            <TouchableOpacity style={[styles.detailAction, { backgroundColor: Colors.primary }]}>
              <Text style={styles.detailActionIcon}>💬</Text>
              <Text style={styles.detailActionLabel}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.detailAction, { backgroundColor: Colors.success }]}>
              <Text style={styles.detailActionIcon}>📹</Text>
              <Text style={styles.detailActionLabel}>Video</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.detailAction, { backgroundColor: Colors.warning }]}>
              <Text style={styles.detailActionIcon}>📝</Text>
              <Text style={styles.detailActionLabel}>Prescribe</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.detailAction, { backgroundColor: Colors.critical }]}>
              <Text style={styles.detailActionIcon}>📋</Text>
              <Text style={styles.detailActionLabel}>Notes</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Condition */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current Condition</Text>
          <Card>
            <Text style={styles.conditionText}>{patient.condition}</Text>
          </Card>
        </View>

        {/* Appointments */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Appointments</Text>
          <Card>
            <View style={styles.appointmentRow}>
              <Text style={styles.appointmentLabel}>Last Visit</Text>
              <Text style={styles.appointmentValue}>{patient.lastVisit}</Text>
            </View>
            <View style={styles.appointmentRow}>
              <Text style={styles.appointmentLabel}>Next Appointment</Text>
              <Text style={styles.appointmentValue}>{patient.nextAppointment}</Text>
            </View>
          </Card>
        </View>

        {/* Action Buttons */}
        <View style={styles.section}>
          <Button title="View Full Medical History" fullWidth onPress={() => {}} />
          <View style={{ height: Spacing.sm }} />
          <Button title="Write Prescription" variant="outline" fullWidth onPress={() => {}} />
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

// Prescription Edit Screen
export const PrescriptionEditScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Write Prescription" onBack={() => navigation.goBack()} />
      <View style={styles.placeholderContent}>
        <Text style={styles.placeholderIcon}>📝</Text>
        <Text style={styles.placeholderTitle}>Prescription Editor</Text>
        <Text style={styles.placeholderDesc}>
          Add medicines, dosage, and instructions
        </Text>
      </View>
    </SafeAreaView>
  );
};

// Clinical Notes Screen
export const ClinicalNotesScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Clinical Notes" onBack={() => navigation.goBack()} />
      <View style={styles.placeholderContent}>
        <Text style={styles.placeholderIcon}>📋</Text>
        <Text style={styles.placeholderTitle}>Clinical Notes</Text>
        <Text style={styles.placeholderDesc}>
          Document observations and treatment plans
        </Text>
      </View>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
  },
  greeting: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.8)',
  },
  doctorName: {
    ...Typography.h2,
    color: Colors.textInverse,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileButtonText: {
    ...Typography.h4,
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
    marginBottom: Spacing.md,
  },
  seeAll: {
    ...Typography.label,
    color: Colors.primary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  statCard: {
    width: '47%',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  statNumber: {
    ...Typography.h2,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  statLabel: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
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
    fontSize: 28,
    marginBottom: Spacing.xs,
  },
  quickActionLabel: {
    ...Typography.caption,
    color: Colors.text,
    textAlign: 'center',
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  appointmentTime: {
    backgroundColor: Colors.primaryLight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    marginRight: Spacing.md,
  },
  appointmentTimeText: {
    ...Typography.label,
    color: Colors.textInverse,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentPatient: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  appointmentType: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  startButton: {
    backgroundColor: Colors.success,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  startButtonText: {
    ...Typography.label,
    color: Colors.textInverse,
  },
  criticalCard: {
    marginBottom: Spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: Colors.critical,
  },
  patientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  patientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  patientInfo: {
    flex: 1,
  },
  patientName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  patientCondition: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  riskBadge: {
    backgroundColor: Colors.emergencyBackground,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  riskBadgeText: {
    ...Typography.caption,
    color: Colors.critical,
    fontWeight: '600',
  },
  patientMeta: {
    flexDirection: 'row',
    gap: Spacing.lg,
  },
  metaText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  listContent: {
    padding: Spacing.lg,
    flexGrow: 1,
  },
  patientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    ...Shadow.sm,
  },
  patientListInfo: {
    flex: 1,
  },
  riskDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  patientDetailCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  detailHeader: {
    alignItems: 'center',
  },
  largeAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  largeAvatarText: {
    fontSize: 36,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  detailInfo: {
    alignItems: 'center',
  },
  detailName: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  detailMeta: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  statusTag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.lg,
  },
  statusTagText: {
    ...Typography.label,
  },
  detailActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  detailAction: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
  },
  detailActionIcon: {
    fontSize: 20,
    marginBottom: Spacing.xs,
  },
  detailActionLabel: {
    ...Typography.caption,
    color: Colors.textInverse,
  },
  conditionText: {
    ...Typography.body,
    color: Colors.text,
  },
  appointmentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  appointmentLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  appointmentValue: {
    ...Typography.body,
    color: Colors.text,
    fontWeight: '600',
  },
  placeholderContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  placeholderIcon: {
    fontSize: 64,
    marginBottom: Spacing.lg,
  },
  placeholderTitle: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  placeholderDesc: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
