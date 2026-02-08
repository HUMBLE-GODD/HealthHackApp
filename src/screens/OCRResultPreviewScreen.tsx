/**
 * OCR Result Preview Screen
 * Shows extracted medicine list, editable
 * Light blue medical theme
 * 
 * TODO: Connect to real OCR backend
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

const extractedMedicines = [
  { id: '1', name: 'Metformin', dosage: '500mg', frequency: '1-0-1', days: '30', verified: true },
  { id: '2', name: 'Amlodipine', dosage: '5mg', frequency: '0-0-1', days: '30', verified: true },
  { id: '3', name: 'Atorvastatin', dosage: '10mg', frequency: '0-0-1', days: '30', verified: false },
  { id: '4', name: 'Vitamin D3', dosage: '60000 IU', frequency: 'Weekly', days: '8', verified: true },
];

export const OCRResultPreviewScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Prescription</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.statusBanner}>
          <Text style={styles.statusIcon}>✅</Text>
          <View style={styles.statusInfo}>
            <Text style={styles.statusTitle}>4 Medicines Detected</Text>
            <Text style={styles.statusSubtitle}>Review and edit if needed</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Extracted Medicines</Text>

        {extractedMedicines.map((med, index) => (
          <View key={med.id} style={styles.medicineCard}>
            <View style={styles.medicineHeader}>
              <View style={styles.medicineIndex}><Text style={styles.indexText}>{index + 1}</Text></View>
              <View style={styles.medicineInfo}>
                <TextInput style={styles.medicineName} value={med.name} placeholder="Medicine name" />
                {med.verified ? (
                  <View style={styles.verifiedBadge}><Text style={styles.verifiedText}>✓ Verified</Text></View>
                ) : (
                  <View style={styles.unverifiedBadge}><Text style={styles.unverifiedText}>⚠ Review</Text></View>
                )}
              </View>
              <TouchableOpacity style={styles.deleteButton}><Text style={styles.deleteIcon}>🗑️</Text></TouchableOpacity>
            </View>

            <View style={styles.medicineDetails}>
              <View style={styles.detailField}><Text style={styles.detailLabel}>Dosage</Text><TextInput style={styles.detailInput} value={med.dosage} /></View>
              <View style={styles.detailField}><Text style={styles.detailLabel}>Frequency</Text><TextInput style={styles.detailInput} value={med.frequency} /></View>
              <View style={styles.detailField}><Text style={styles.detailLabel}>Days</Text><TextInput style={styles.detailInput} value={med.days} /></View>
            </View>

            <TouchableOpacity style={styles.enrichButton} onPress={() => navigation.navigate('MedicineEnrichment')}>
              <Text style={styles.enrichButtonText}>💊 View Details & Alternatives</Text>
            </TouchableOpacity>
          </View>
        ))}

        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addIcon}>➕</Text>
          <Text style={styles.addText}>Add Medicine</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.continueButton} onPress={() => navigation.navigate('DecisionToggle')}>
          <Text style={styles.continueButtonText}>Continue</Text>
          <Text style={styles.continueArrow}>→</Text>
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
  scrollView: { flex: 1, paddingHorizontal: 16 },
  statusBanner: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F7EF', borderRadius: 14, padding: 16, marginTop: 16, borderWidth: 1, borderColor: '#4CAF7D' },
  statusIcon: { fontSize: 32, marginRight: 14 },
  statusInfo: { flex: 1 },
  statusTitle: { fontSize: 18, fontWeight: '700', color: '#1A5D3A' },
  statusSubtitle: { fontSize: 14, color: '#4CAF7D', marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 24, marginBottom: 12 },
  medicineCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  medicineHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  medicineIndex: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  indexText: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  medicineInfo: { flex: 1 },
  medicineName: { fontSize: 18, fontWeight: '700', color: '#1A365D', padding: 0 },
  verifiedBadge: { alignSelf: 'flex-start', backgroundColor: '#E8F7EF', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginTop: 4 },
  verifiedText: { fontSize: 11, fontWeight: '600', color: '#4CAF7D' },
  unverifiedBadge: { alignSelf: 'flex-start', backgroundColor: '#FFF8EB', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 10, marginTop: 4 },
  unverifiedText: { fontSize: 11, fontWeight: '600', color: '#E5A84D' },
  deleteButton: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  deleteIcon: { fontSize: 18 },
  medicineDetails: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  detailField: { flex: 1 },
  detailLabel: { fontSize: 11, fontWeight: '600', color: '#64748B', marginBottom: 4 },
  detailInput: { backgroundColor: '#EBF5FF', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8, fontSize: 14, fontWeight: '600', color: '#1A365D', textAlign: 'center' },
  enrichButton: { backgroundColor: '#E3F0FF', borderRadius: 10, paddingVertical: 10, alignItems: 'center', borderWidth: 1, borderColor: '#4A90D9' },
  enrichButtonText: { fontSize: 14, fontWeight: '600', color: '#4A90D9' },
  addButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E3F0FF', borderRadius: 14, paddingVertical: 16, marginTop: 8, borderWidth: 2, borderColor: '#4A90D9', borderStyle: 'dashed' },
  addIcon: { fontSize: 18, marginRight: 8 },
  addText: { fontSize: 16, fontWeight: '600', color: '#4A90D9' },
  continueButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF7D', borderRadius: 16, paddingVertical: 18, marginTop: 24, shadowColor: '#4CAF7D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  continueButtonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF', marginRight: 8 },
  continueArrow: { fontSize: 20, color: '#FFFFFF' },
  bottomPadding: { height: 32 },
});
