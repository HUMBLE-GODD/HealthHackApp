/**
 * Doctor Patient List Screen
 * All patients for the doctor
 * Light blue medical theme
 * 
 * TODO: Connect to backend for real patient data
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const patients = [
  { id: '1', name: 'Tatya', age: 45, gender: 'M', condition: 'Diabetes', lastVisit: '2 days ago', status: 'Active' },
  { id: '2', name: 'Sunita Devi', age: 38, gender: 'F', condition: 'Hypertension', lastVisit: '1 week ago', status: 'Active' },
  { id: '3', name: 'Arun Patel', age: 52, gender: 'M', condition: 'Heart Disease', lastVisit: '2 weeks ago', status: 'Follow-up' },
  { id: '4', name: 'Priya Sharma', age: 29, gender: 'F', condition: 'Thyroid', lastVisit: '3 weeks ago', status: 'Active' },
  { id: '5', name: 'Mohan Singh', age: 61, gender: 'M', condition: 'Diabetes', lastVisit: '1 month ago', status: 'Critical' },
  { id: '6', name: 'Lakshmi Rao', age: 48, gender: 'F', condition: 'Asthma', lastVisit: '5 days ago', status: 'Active' },
];

export const DoctorPatientListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Critical': return { bg: '#FFF0F0', text: '#E06469' };
      case 'Follow-up': return { bg: '#FFF8EB', text: '#E5A84D' };
      default: return { bg: '#E8F7EF', text: '#4CAF7D' };
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Patients</Text>
        <TouchableOpacity style={styles.filterButton}><Text style={styles.filterIcon}>⚙️</Text></TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput style={styles.searchInput} placeholder="Search patients..." placeholderTextColor="#94A3B8" />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statItem}><Text style={styles.statValue}>{patients.length}</Text><Text style={styles.statLabel}>Total</Text></View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}><Text style={[styles.statValue, { color: '#4CAF7D' }]}>{patients.filter(p => p.status === 'Active').length}</Text><Text style={styles.statLabel}>Active</Text></View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}><Text style={[styles.statValue, { color: '#E06469' }]}>{patients.filter(p => p.status === 'Critical').length}</Text><Text style={styles.statLabel}>Critical</Text></View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {patients.map((patient) => {
          const statusStyle = getStatusStyle(patient.status);
          return (
            <TouchableOpacity key={patient.id} style={styles.patientCard} onPress={() => navigation.navigate('PatientTimelinePreview')}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{patient.name[0]}</Text></View>
              <View style={styles.patientInfo}>
                <Text style={styles.patientName}>{patient.name}</Text>
                <Text style={styles.patientMeta}>{patient.gender === 'M' ? '♂' : '♀'} {patient.age} yrs • {patient.condition}</Text>
                <Text style={styles.lastVisit}>Last: {patient.lastVisit}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg }]}><Text style={[styles.statusText, { color: statusStyle.text }]}>{patient.status}</Text></View>
            </TouchableOpacity>
          );
        })}
        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EBF5FF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E2EBF5' },
  backButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 24, color: '#1A365D' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A365D' },
  filterButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  filterIcon: { fontSize: 18 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', margin: 16, borderRadius: 14, paddingHorizontal: 16, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { flex: 1, paddingVertical: 14, fontSize: 16, color: '#1A365D' },
  statsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFFFFF', marginHorizontal: 16, marginBottom: 16, borderRadius: 12, padding: 14, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  statItem: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '800', color: '#4A90D9' },
  statLabel: { fontSize: 12, color: '#64748B', marginTop: 2 },
  statDivider: { width: 1, height: 32, backgroundColor: '#E2EBF5' },
  scrollView: { flex: 1, paddingHorizontal: 16 },
  patientCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  patientMeta: { fontSize: 13, color: '#64748B', marginTop: 2 },
  lastVisit: { fontSize: 12, color: '#94A3B8', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  statusText: { fontSize: 12, fontWeight: '700' },
  bottomPadding: { height: 32 },
});
