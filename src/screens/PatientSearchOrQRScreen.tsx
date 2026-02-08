/**
 * Patient Search or QR Screen
 * Search patients or scan QR code
 * Light blue medical theme
 * 
 * TODO: Add camera for QR scanning
 * TODO: Add search backend
 */

import React, { useState } from 'react';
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

const recentPatients = [
  { id: '1', name: 'Tatya', lastVisit: 'Today', condition: 'Diabetes' },
  { id: '2', name: 'Sunita Devi', lastVisit: '2 days ago', condition: 'Hypertension' },
  { id: '3', name: 'Arun Patel', lastVisit: '1 week ago', condition: 'Heart Disease' },
];

export const PatientSearchOrQRScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [searchText, setSearchText] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Find Patient</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or phone..."
            placeholderTextColor="#94A3B8"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* QR Scan Button */}
        <TouchableOpacity style={styles.qrCard} activeOpacity={0.8}>
          <View style={styles.qrIcon}>
            <Text style={styles.qrIconText}>📷</Text>
          </View>
          <View style={styles.qrInfo}>
            <Text style={styles.qrTitle}>Scan Patient QR</Text>
            <Text style={styles.qrSubtitle}>Quick lookup using patient's QR code</Text>
          </View>
          <Text style={styles.qrArrow}>→</Text>
        </TouchableOpacity>

        {/* Recent Patients */}
        <Text style={styles.sectionTitle}>Recent Patients</Text>

        {recentPatients.map((patient) => (
          <TouchableOpacity 
            key={patient.id}
            style={styles.patientCard}
            onPress={() => navigation.navigate('PatientTimelinePreview')}
          >
            <View style={styles.patientAvatar}>
              <Text style={styles.avatarText}>{patient.name[0]}</Text>
            </View>
            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>{patient.name}</Text>
              <Text style={styles.patientMeta}>{patient.condition} • {patient.lastVisit}</Text>
            </View>
            <View style={styles.patientArrow}>
              <Text style={styles.arrowText}>→</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Add New Patient */}
        <TouchableOpacity style={styles.addCard} activeOpacity={0.7}>
          <Text style={styles.addIcon}>➕</Text>
          <Text style={styles.addText}>Add New Patient</Text>
        </TouchableOpacity>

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
  placeholder: { width: 42 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', marginTop: 16, borderRadius: 14, paddingHorizontal: 16, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { flex: 1, paddingVertical: 15, fontSize: 16, color: '#1A365D' },
  qrCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16, borderWidth: 1, borderColor: '#4A90D9', shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  qrIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  qrIconText: { fontSize: 28 },
  qrInfo: { flex: 1 },
  qrTitle: { fontSize: 17, fontWeight: '700', color: '#1A365D' },
  qrSubtitle: { fontSize: 13, color: '#64748B', marginTop: 3 },
  qrArrow: { fontSize: 20, color: '#4A90D9' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 28, marginBottom: 14 },
  patientCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginBottom: 10, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  patientAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { fontSize: 20, fontWeight: '700', color: '#FFFFFF' },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  patientMeta: { fontSize: 13, color: '#64748B', marginTop: 3 },
  patientArrow: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  arrowText: { fontSize: 16, color: '#4A90D9' },
  addCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E3F0FF', borderRadius: 14, padding: 18, marginTop: 12, borderWidth: 2, borderColor: '#4A90D9', borderStyle: 'dashed' },
  addIcon: { fontSize: 20, marginRight: 10 },
  addText: { fontSize: 16, fontWeight: '600', color: '#4A90D9' },
  bottomPadding: { height: 32 },
});
