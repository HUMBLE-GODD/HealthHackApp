/**
 * Medicines Screen
 * Track medications and reminders
 * Light blue medical theme
 * 
 * TODO: Add reminder scheduling
 * TODO: Add medicine interaction checker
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

const medicines = [
  { id: '1', name: 'Metformin 500mg', timing: 'After breakfast & dinner', remaining: 24, icon: '💊' },
  { id: '2', name: 'Amlodipine 5mg', timing: 'After dinner', remaining: 28, icon: '💊' },
  { id: '3', name: 'Atorvastatin 10mg', timing: 'At bedtime', remaining: 15, icon: '💊' },
  { id: '4', name: 'Vitamin D3 60000 IU', timing: 'Weekly - Sunday', remaining: 4, icon: '☀️' },
];

const todayDoses = [
  { time: '8:00 AM', status: 'taken', meds: ['Metformin 500mg'] },
  { time: '8:00 PM', status: 'pending', meds: ['Metformin 500mg', 'Amlodipine 5mg', 'Atorvastatin 10mg'] },
];

export const MedicinesScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medicines</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addIcon}>➕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Today's Schedule */}
        <Text style={styles.sectionTitle}>Today's Schedule</Text>
        
        {todayDoses.map((dose, index) => (
          <View key={index} style={styles.doseCard}>
            <View style={styles.doseHeader}>
              <Text style={styles.doseTime}>{dose.time}</Text>
              <View style={[
                styles.doseStatus,
                dose.status === 'taken' && styles.takenStatus,
                dose.status === 'pending' && styles.pendingStatus,
              ]}>
                <Text style={[
                  styles.doseStatusText,
                  dose.status === 'taken' && styles.takenStatusText,
                  dose.status === 'pending' && styles.pendingStatusText,
                ]}>
                  {dose.status === 'taken' ? '✓ Taken' : '⏳ Pending'}
                </Text>
              </View>
            </View>
            <View style={styles.doseMeds}>
              {dose.meds.map((med, i) => (
                <View key={i} style={styles.doseMedItem}>
                  <Text style={styles.doseMedIcon}>💊</Text>
                  <Text style={styles.doseMedName}>{med}</Text>
                </View>
              ))}
            </View>
            {dose.status === 'pending' && (
              <TouchableOpacity style={styles.takeButton} activeOpacity={0.8}>
                <Text style={styles.takeButtonText}>Mark as Taken</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}

        {/* All Medicines */}
        <Text style={styles.sectionTitle}>All Medicines</Text>

        {medicines.map((med) => (
          <TouchableOpacity key={med.id} style={styles.medicineCard} activeOpacity={0.7}>
            <View style={styles.medicineIcon}>
              <Text style={styles.medicineIconText}>{med.icon}</Text>
            </View>
            <View style={styles.medicineInfo}>
              <Text style={styles.medicineName}>{med.name}</Text>
              <Text style={styles.medicineTiming}>{med.timing}</Text>
            </View>
            <View style={styles.medicineRemaining}>
              <Text style={[
                styles.remainingValue,
                med.remaining <= 7 && styles.lowStock
              ]}>{med.remaining}</Text>
              <Text style={styles.remainingLabel}>left</Text>
            </View>
          </TouchableOpacity>
        ))}

        {/* Refill Reminder */}
        <View style={styles.refillCard}>
          <Text style={styles.refillIcon}>🔔</Text>
          <View style={styles.refillInfo}>
            <Text style={styles.refillTitle}>Low Stock Alert</Text>
            <Text style={styles.refillText}>Atorvastatin needs refill soon</Text>
          </View>
          <TouchableOpacity style={styles.orderButton}>
            <Text style={styles.orderButtonText}>Order</Text>
          </TouchableOpacity>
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
  addButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  addIcon: { fontSize: 16 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 20, marginBottom: 14 },
  doseCard: {
    backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 12,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  doseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  doseTime: { fontSize: 18, fontWeight: '700', color: '#1A365D' },
  doseStatus: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  takenStatus: { backgroundColor: '#E8F7EF' },
  pendingStatus: { backgroundColor: '#FFF8EB' },
  doseStatusText: { fontSize: 13, fontWeight: '600' },
  takenStatusText: { color: '#4CAF7D' },
  pendingStatusText: { color: '#E5A84D' },
  doseMeds: { gap: 8 },
  doseMedItem: { flexDirection: 'row', alignItems: 'center' },
  doseMedIcon: { fontSize: 18, marginRight: 10 },
  doseMedName: { fontSize: 15, color: '#1A365D' },
  takeButton: { backgroundColor: '#4A90D9', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 14 },
  takeButtonText: { fontSize: 16, fontWeight: '600', color: '#FFFFFF' },
  medicineCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginBottom: 10,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2,
  },
  medicineIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  medicineIconText: { fontSize: 22 },
  medicineInfo: { flex: 1 },
  medicineName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  medicineTiming: { fontSize: 13, color: '#64748B', marginTop: 3 },
  medicineRemaining: { alignItems: 'center', backgroundColor: '#E3F0FF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  remainingValue: { fontSize: 18, fontWeight: '700', color: '#4A90D9' },
  lowStock: { color: '#E06469' },
  remainingLabel: { fontSize: 10, color: '#64748B' },
  refillCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF8EB', borderRadius: 14, padding: 16, marginTop: 8,
    borderWidth: 1, borderColor: '#E5A84D',
  },
  refillIcon: { fontSize: 24, marginRight: 12 },
  refillInfo: { flex: 1 },
  refillTitle: { fontSize: 14, fontWeight: '600', color: '#E5A84D' },
  refillText: { fontSize: 13, color: '#64748B', marginTop: 2 },
  orderButton: { backgroundColor: '#E5A84D', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  orderButtonText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  bottomPadding: { height: 32 },
});
