/**
 * Prescription Upload Screen
 * Upload or capture prescriptions
 * Light blue medical theme
 * 
 * TODO: Add real upload functionality
 * TODO: Add OCR processing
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

const recentPrescriptions = [
  { id: '1', doctor: 'Dr. Anil Sharma', date: '05 Feb 2026', medicines: 4 },
  { id: '2', doctor: 'Dr. Anil Sharma', date: '01 Feb 2026', medicines: 3 },
  { id: '3', doctor: 'Dr. Priya Gupta', date: '15 Jan 2026', medicines: 2 },
];

export const PrescriptionUploadScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Prescriptions</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Upload Options */}
        <Text style={styles.sectionTitle}>Add New Prescription</Text>

        <TouchableOpacity style={styles.uploadCard} activeOpacity={0.8}>
          <View style={styles.uploadIcon}><Text style={styles.uploadIconText}>📷</Text></View>
          <View style={styles.uploadInfo}>
            <Text style={styles.uploadTitle}>Capture Photo</Text>
            <Text style={styles.uploadSubtitle}>Take a picture of prescription</Text>
          </View>
          <Text style={styles.uploadArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.uploadCard} activeOpacity={0.8}>
          <View style={[styles.uploadIcon, { backgroundColor: '#F5F3FF' }]}><Text style={styles.uploadIconText}>📄</Text></View>
          <View style={styles.uploadInfo}>
            <Text style={styles.uploadTitle}>Upload File</Text>
            <Text style={styles.uploadSubtitle}>PDF or image from gallery</Text>
          </View>
          <Text style={styles.uploadArrow}>→</Text>
        </TouchableOpacity>

        {/* Recent Prescriptions */}
        <Text style={styles.sectionTitle}>Recent Prescriptions</Text>

        {recentPrescriptions.map((rx) => (
          <TouchableOpacity key={rx.id} style={styles.rxCard} activeOpacity={0.7}>
            <View style={styles.rxIcon}><Text style={styles.rxIconText}>📋</Text></View>
            <View style={styles.rxInfo}>
              <Text style={styles.rxDoctor}>{rx.doctor}</Text>
              <Text style={styles.rxMeta}>{rx.date} • {rx.medicines} medicines</Text>
            </View>
            <View style={styles.viewButton}><Text style={styles.viewText}>View</Text></View>
          </TouchableOpacity>
        ))}

        {/* Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoIcon}>💡</Text>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Get medicine reminders</Text>
            <Text style={styles.infoText}>Upload prescriptions to track medicines and get timely reminders.</Text>
          </View>
        </View>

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
  placeholder: { width: 42 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 24, marginBottom: 14 },
  uploadCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 12, borderWidth: 1, borderColor: '#E2EBF5', shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  uploadIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  uploadIconText: { fontSize: 28 },
  uploadInfo: { flex: 1 },
  uploadTitle: { fontSize: 17, fontWeight: '700', color: '#1A365D' },
  uploadSubtitle: { fontSize: 14, color: '#64748B', marginTop: 3 },
  uploadArrow: { fontSize: 20, color: '#4A90D9' },
  rxCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  rxIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  rxIconText: { fontSize: 22 },
  rxInfo: { flex: 1 },
  rxDoctor: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  rxMeta: { fontSize: 13, color: '#64748B', marginTop: 3 },
  viewButton: { backgroundColor: '#E3F0FF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  viewText: { fontSize: 14, fontWeight: '600', color: '#4A90D9' },
  infoCard: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#E3F0FF', borderRadius: 14, padding: 16, marginTop: 16, borderWidth: 1, borderColor: '#4A90D9' },
  infoIcon: { fontSize: 24, marginRight: 14 },
  infoContent: { flex: 1 },
  infoTitle: { fontSize: 15, fontWeight: '600', color: '#1A365D', marginBottom: 4 },
  infoText: { fontSize: 13, color: '#4A90D9', lineHeight: 19 },
  bottomPadding: { height: 32 },
});
