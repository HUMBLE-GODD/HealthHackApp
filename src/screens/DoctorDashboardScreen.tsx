/**
 * Doctor Dashboard Screen (Patient View)
 * Doctor details and appointment booking for patients
 * Light blue medical theme
 * 
 * TODO: Add real appointment booking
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

const doctorInfo = {
  name: 'Dr. Anil Sharma',
  specialty: 'General Physician',
  clinic: 'Sharma Family Clinic',
  experience: '15 years',
  rating: '4.8',
  consultations: '500+',
};

const upcomingAppointments = [
  { id: '1', date: 'Today', time: '4:00 PM', type: 'Follow-up' },
  { id: '2', date: 'Feb 12', time: '10:00 AM', type: 'Consultation' },
];

export const DoctorDashboardScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Doctor</Text>
        <TouchableOpacity style={styles.callButton}><Text style={styles.callIcon}>📞</Text></TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Doctor Card */}
        <View style={styles.doctorCard}>
          <View style={styles.doctorAvatar}><Text style={styles.avatarText}>AS</Text></View>
          <Text style={styles.doctorName}>{doctorInfo.name}</Text>
          <Text style={styles.specialty}>{doctorInfo.specialty}</Text>
          <Text style={styles.clinic}>🏥 {doctorInfo.clinic}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statItem}><Text style={styles.statValue}>{doctorInfo.experience}</Text><Text style={styles.statLabel}>Experience</Text></View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}><Text style={styles.statValue}>⭐ {doctorInfo.rating}</Text><Text style={styles.statLabel}>Rating</Text></View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}><Text style={styles.statValue}>{doctorInfo.consultations}</Text><Text style={styles.statLabel}>Patients</Text></View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.actionsRow}>
          <TouchableOpacity style={styles.actionButton}>
            <View style={styles.actionIcon}><Text style={styles.actionIconText}>💬</Text></View>
            <Text style={styles.actionText}>Chat</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: '#E8F7EF' }]}><Text style={styles.actionIconText}>📹</Text></View>
            <Text style={styles.actionText}>Video Call</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: '#FFF8EB' }]}><Text style={styles.actionIconText}>📅</Text></View>
            <Text style={styles.actionText}>Book</Text>
          </TouchableOpacity>
        </View>

        {/* Upcoming Appointments */}
        <Text style={styles.sectionTitle}>Upcoming Appointments</Text>

        {upcomingAppointments.map((apt) => (
          <View key={apt.id} style={styles.appointmentCard}>
            <View style={styles.aptDate}><Text style={styles.aptDateText}>{apt.date}</Text></View>
            <View style={styles.aptInfo}>
              <Text style={styles.aptTime}>{apt.time}</Text>
              <Text style={styles.aptType}>{apt.type}</Text>
            </View>
          </View>
        ))}

        {/* Book New */}
        <TouchableOpacity style={styles.bookButton} activeOpacity={0.8}>
          <Text style={styles.bookIcon}>📅</Text>
          <Text style={styles.bookButtonText}>Book New Appointment</Text>
        </TouchableOpacity>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F7FF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E2EBF5' },
  backButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 24, color: '#1A365D' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A365D' },
  callButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  callIcon: { fontSize: 18 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  doctorCard: { backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, marginTop: 16, alignItems: 'center', shadowColor: '#1A365D', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4 },
  doctorAvatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginBottom: 14 },
  avatarText: { fontSize: 28, fontWeight: '700', color: '#FFFFFF' },
  doctorName: { fontSize: 24, fontWeight: '700', color: '#1A365D' },
  specialty: { fontSize: 16, color: '#64748B', marginTop: 4 },
  clinic: { fontSize: 14, color: '#4A90D9', marginTop: 6 },
  statsRow: { flexDirection: 'row', alignItems: 'center', marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: '#E2EBF5', width: '100%' },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 18, fontWeight: '700', color: '#1A365D' },
  statLabel: { fontSize: 12, color: '#64748B', marginTop: 4 },
  statDivider: { width: 1, height: 40, backgroundColor: '#E2EBF5' },
  actionsRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20 },
  actionButton: { alignItems: 'center' },
  actionIcon: { width: 56, height: 56, borderRadius: 18, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  actionIconText: { fontSize: 26 },
  actionText: { fontSize: 13, fontWeight: '600', color: '#1A365D' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 28, marginBottom: 14 },
  appointmentCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginBottom: 10, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  aptDate: { backgroundColor: '#E3F0FF', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, marginRight: 14 },
  aptDateText: { fontSize: 14, fontWeight: '700', color: '#4A90D9' },
  aptInfo: { flex: 1 },
  aptTime: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  aptType: { fontSize: 13, color: '#64748B', marginTop: 3 },
  bookButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4A90D9', borderRadius: 16, paddingVertical: 18, marginTop: 16, shadowColor: '#4A90D9', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  bookIcon: { fontSize: 20, marginRight: 10 },
  bookButtonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  bottomPadding: { height: 32 },
});
