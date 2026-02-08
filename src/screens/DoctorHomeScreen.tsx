/**
 * Doctor Home Screen
 * Main dashboard for doctors - professional clinic layout
 * Light blue medical theme - Doctor variant
 * 
 * TODO: Connect to backend for real data
 * TODO: Add real-time appointment updates
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const doctorInfo = {
  name: 'Dr. Anil Sharma',
  clinic: 'Sharma Family Clinic',
  specialty: 'General Physician',
};

const stats = [
  { label: "Today's Appointments", value: '12', icon: '📅', color: '#4A90D9' },
  { label: 'Active Patients', value: '48', icon: '👥', color: '#4CAF7D' },
  { label: 'Pending Follow-ups', value: '5', icon: '🔔', color: '#E5A84D' },
];

const todaySchedule = [
  { id: '1', time: '10:00 AM', name: 'Tatya', type: 'Follow-up', status: 'Next' },
  { id: '2', time: '10:30 AM', name: 'Sunita Devi', type: 'New', status: 'Waiting' },
  { id: '3', time: '11:00 AM', name: 'Arun Patel', type: 'Consultation', status: 'Scheduled' },
];

export const DoctorHomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3A7BC8" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={() => navigation.navigate('RoleSelection')}
          >
            <Text style={styles.logoutIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.clinicBadge}>
            <Text style={styles.clinicBadgeText}>🏥 DOCTOR MODE</Text>
          </View>
          <TouchableOpacity style={styles.notifButton}>
            <Text style={styles.notifIcon}>🔔</Text>
            <View style={styles.notifBadge}><Text style={styles.notifBadgeText}>3</Text></View>
          </TouchableOpacity>
        </View>
        <View style={styles.doctorInfo}>
          <View style={styles.doctorAvatar}>
            <Text style={styles.avatarText}>AS</Text>
          </View>
          <View style={styles.doctorDetails}>
            <Text style={styles.doctorName}>{doctorInfo.name}</Text>
            <Text style={styles.clinicName}>{doctorInfo.clinic}</Text>
            <Text style={styles.specialty}>{doctorInfo.specialty}</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Stats */}
        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('PatientSearchOrQR')}>
            <View style={[styles.actionIcon, { backgroundColor: '#E8F7EF' }]}>
              <Text style={styles.actionIconText}>➕</Text>
            </View>
            <Text style={styles.actionTitle}>New Consultation</Text>
            <Text style={styles.actionSubtitle}>Start patient visit</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('PatientSearchOrQR')}>
            <View style={[styles.actionIcon, { backgroundColor: '#E3F0FF' }]}>
              <Text style={styles.actionIconText}>📷</Text>
            </View>
            <Text style={styles.actionTitle}>Scan QR</Text>
            <Text style={styles.actionSubtitle}>Quick patient lookup</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => navigation.navigate('DoctorPatientList')}>
            <View style={[styles.actionIcon, { backgroundColor: '#F5F3FF' }]}>
              <Text style={styles.actionIconText}>👥</Text>
            </View>
            <Text style={styles.actionTitle}>Patient List</Text>
            <Text style={styles.actionSubtitle}>View all patients</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFF8EB' }]}>
              <Text style={styles.actionIconText}>📋</Text>
            </View>
            <Text style={styles.actionTitle}>Past Consults</Text>
            <Text style={styles.actionSubtitle}>History & records</Text>
          </TouchableOpacity>
        </View>

        {/* Today's Schedule */}
        <View style={styles.scheduleSection}>
          <View style={styles.scheduleHeader}>
            <Text style={styles.sectionTitle}>Today's Schedule</Text>
            <TouchableOpacity><Text style={styles.viewAllText}>View All</Text></TouchableOpacity>
          </View>

          {todaySchedule.map((apt) => (
            <TouchableOpacity 
              key={apt.id} 
              style={styles.scheduleCard}
              onPress={() => navigation.navigate('PatientTimelinePreview')}
            >
              <View style={styles.scheduleTime}>
                <Text style={styles.timeText}>{apt.time}</Text>
              </View>
              <View style={styles.scheduleDivider} />
              <View style={styles.scheduleInfo}>
                <Text style={styles.patientName}>{apt.name}</Text>
                <Text style={styles.visitType}>{apt.type}</Text>
              </View>
              <View style={[
                styles.statusBadge,
                apt.status === 'Next' && styles.nextBadge,
                apt.status === 'Waiting' && styles.waitingBadge,
              ]}>
                <Text style={[
                  styles.statusText,
                  apt.status === 'Next' && styles.nextText,
                  apt.status === 'Waiting' && styles.waitingText,
                ]}>{apt.status}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EBF5FF' },
  header: { backgroundColor: '#3A7BC8', paddingBottom: 20 },
  headerTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  logoutButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  logoutIcon: { fontSize: 22, color: '#FFFFFF' },
  clinicBadge: { backgroundColor: 'rgba(255,255,255,0.25)', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 14 },
  clinicBadgeText: { fontSize: 12, fontWeight: '700', color: '#FFFFFF' },
  notifButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  notifIcon: { fontSize: 18 },
  notifBadge: { position: 'absolute', top: 6, right: 6, backgroundColor: '#E06469', width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center' },
  notifBadgeText: { fontSize: 10, fontWeight: '700', color: '#FFFFFF' },
  doctorInfo: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 8 },
  doctorAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { fontSize: 22, fontWeight: '700', color: '#3A7BC8' },
  doctorDetails: { flex: 1 },
  doctorName: { fontSize: 22, fontWeight: '700', color: '#FFFFFF' },
  clinicName: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 2 },
  specialty: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  scrollView: { flex: 1, paddingHorizontal: 16 },
  statsRow: { flexDirection: 'row', marginTop: 16, gap: 10 },
  statCard: { flex: 1, backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, alignItems: 'center', shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  statIcon: { fontSize: 22, marginBottom: 6 },
  statValue: { fontSize: 26, fontWeight: '800' },
  statLabel: { fontSize: 10, color: '#64748B', textAlign: 'center', marginTop: 4 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 24, marginBottom: 12 },
  actionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  actionCard: { width: '47%', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  actionIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  actionIconText: { fontSize: 24 },
  actionTitle: { fontSize: 15, fontWeight: '700', color: '#1A365D' },
  actionSubtitle: { fontSize: 12, color: '#64748B', marginTop: 3 },
  scheduleSection: { marginTop: 8 },
  scheduleHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  viewAllText: { fontSize: 14, fontWeight: '600', color: '#4A90D9' },
  scheduleCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  scheduleTime: { width: 70 },
  timeText: { fontSize: 14, fontWeight: '700', color: '#4A90D9' },
  scheduleDivider: { width: 2, height: 36, backgroundColor: '#E2EBF5', borderRadius: 1, marginHorizontal: 12 },
  scheduleInfo: { flex: 1 },
  patientName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  visitType: { fontSize: 13, color: '#64748B', marginTop: 2 },
  statusBadge: { backgroundColor: '#E2EBF5', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  nextBadge: { backgroundColor: '#4CAF7D' },
  waitingBadge: { backgroundColor: '#FFF8EB' },
  statusText: { fontSize: 12, fontWeight: '700', color: '#64748B' },
  nextText: { color: '#FFFFFF' },
  waitingText: { color: '#E5A84D' },
  bottomPadding: { height: 32 },
});
