/**
 * Emergency Card Screen
 * Quick access to critical medical information
 * Light blue medical theme with emergency accent
 * 
 * TODO: Add QR code generation
 * TODO: Add share functionality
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

// Mock emergency data
const emergencyData = {
  name: 'Tatya',
  age: 45,
  gender: 'Male',
  bloodGroup: 'B+',
  allergies: ['Penicillin', 'Sulfa drugs'],
  conditions: ['Type 2 Diabetes', 'Hypertension'],
  emergency1: { name: 'Sunita (Wife)', phone: '+91 98765 43211' },
  emergency2: { name: 'Arun (Son)', phone: '+91 98765 43212' },
  doctor: { name: 'Dr. Anil Sharma', phone: '+91 98765 43000' },
  insurance: 'Star Health - POL123456789',
};

export const EmergencyCardScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Emergency Card</Text>
        <TouchableOpacity style={styles.shareButton}>
          <Text style={styles.shareIcon}>📤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Blood Group Highlight */}
        <View style={styles.bloodCard}>
          <Text style={styles.bloodLabel}>Blood Group</Text>
          <Text style={styles.bloodValue}>{emergencyData.bloodGroup}</Text>
          <View style={styles.bloodDivider} />
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{emergencyData.name}</Text>
            <Text style={styles.patientMeta}>{emergencyData.gender}, {emergencyData.age} years</Text>
          </View>
        </View>

        {/* Critical Allergies */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>⚠️</Text>
            <Text style={styles.sectionTitle}>Allergies</Text>
          </View>
          <View style={styles.tagRow}>
            {emergencyData.allergies.map((allergy, i) => (
              <View key={i} style={styles.allergyTag}>
                <Text style={styles.allergyText}>{allergy}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Medical Conditions */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🏥</Text>
            <Text style={styles.sectionTitle}>Medical Conditions</Text>
          </View>
          {emergencyData.conditions.map((condition, i) => (
            <View key={i} style={styles.conditionRow}>
              <View style={styles.conditionDot} />
              <Text style={styles.conditionText}>{condition}</Text>
            </View>
          ))}
        </View>

        {/* Emergency Contacts */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>📞</Text>
            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          </View>
          
          <TouchableOpacity style={styles.contactRow}>
            <View style={styles.contactIcon}><Text style={styles.contactIconText}>👨‍👩‍👧</Text></View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{emergencyData.emergency1.name}</Text>
              <Text style={styles.contactPhone}>{emergencyData.emergency1.phone}</Text>
            </View>
            <View style={styles.callButton}><Text style={styles.callButtonText}>📞</Text></View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.contactRow}>
            <View style={styles.contactIcon}><Text style={styles.contactIconText}>👤</Text></View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{emergencyData.emergency2.name}</Text>
              <Text style={styles.contactPhone}>{emergencyData.emergency2.phone}</Text>
            </View>
            <View style={styles.callButton}><Text style={styles.callButtonText}>📞</Text></View>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.contactRow, { borderBottomWidth: 0 }]}>
            <View style={[styles.contactIcon, { backgroundColor: '#E3F0FF' }]}><Text style={styles.contactIconText}>👨‍⚕️</Text></View>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>{emergencyData.doctor.name}</Text>
              <Text style={styles.contactPhone}>{emergencyData.doctor.phone}</Text>
            </View>
            <View style={styles.callButton}><Text style={styles.callButtonText}>📞</Text></View>
          </TouchableOpacity>
        </View>

        {/* Insurance */}
        <View style={styles.insuranceCard}>
          <Text style={styles.insuranceIcon}>🪪</Text>
          <View style={styles.insuranceInfo}>
            <Text style={styles.insuranceLabel}>Insurance</Text>
            <Text style={styles.insuranceValue}>{emergencyData.insurance}</Text>
          </View>
        </View>

        {/* QR Code */}
        <View style={styles.qrCard}>
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrText}>📱</Text>
          </View>
          <Text style={styles.qrTitle}>Scan for Full Medical Profile</Text>
          <Text style={styles.qrSubtitle}>Share this QR with emergency responders</Text>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F7FF' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#FFFFFF',
    borderBottomWidth: 1, borderBottomColor: '#E2EBF5',
  },
  backButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 24, color: '#1A365D' },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1A365D' },
  shareButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  shareIcon: { fontSize: 18 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  bloodCard: {
    alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 20, padding: 24, marginTop: 16,
    borderWidth: 2, borderColor: '#E06469',
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 4,
  },
  bloodLabel: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  bloodValue: { fontSize: 56, fontWeight: '800', color: '#E06469', marginTop: 4 },
  bloodDivider: { width: 80, height: 2, backgroundColor: '#E2EBF5', marginVertical: 16, borderRadius: 1 },
  patientInfo: { alignItems: 'center' },
  patientName: { fontSize: 22, fontWeight: '700', color: '#1A365D' },
  patientMeta: { fontSize: 14, color: '#64748B', marginTop: 4 },
  sectionCard: {
    backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  sectionIcon: { fontSize: 20, marginRight: 10 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1A365D' },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  allergyTag: { backgroundColor: '#FFF0F0', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E06469' },
  allergyText: { fontSize: 14, fontWeight: '600', color: '#E06469' },
  conditionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  conditionDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4A90D9', marginRight: 12 },
  conditionText: { fontSize: 15, color: '#1A365D' },
  contactRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#E2EBF5' },
  contactIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFF0F0', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  contactIconText: { fontSize: 20 },
  contactInfo: { flex: 1 },
  contactName: { fontSize: 15, fontWeight: '600', color: '#1A365D' },
  contactPhone: { fontSize: 13, color: '#64748B', marginTop: 2 },
  callButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  callButtonText: { fontSize: 18 },
  insuranceCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginTop: 16,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  insuranceIcon: { fontSize: 28, marginRight: 14 },
  insuranceInfo: { flex: 1 },
  insuranceLabel: { fontSize: 12, color: '#64748B' },
  insuranceValue: { fontSize: 15, fontWeight: '600', color: '#1A365D', marginTop: 2 },
  qrCard: {
    alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 24, marginTop: 16,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  qrPlaceholder: { width: 120, height: 120, borderRadius: 16, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  qrText: { fontSize: 48 },
  qrTitle: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  qrSubtitle: { fontSize: 13, color: '#64748B', marginTop: 4, textAlign: 'center' },
  bottomPadding: { height: 32 },
});
