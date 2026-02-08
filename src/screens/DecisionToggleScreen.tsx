/**
 * Decision Toggle Screen
 * Send to chemist or digital copy
 * Light blue medical theme
 * 
 * TODO: Add Socket.io for chemist notification
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const prescriptionSummary = {
  patient: 'Tatya',
  medicines: [
    { name: 'Metformin 500mg', qty: 30, price: 45 },
    { name: 'Amlodipine 5mg', qty: 30, price: 28 },
    { name: 'Atorvastatin 10mg', qty: 30, price: 65 },
    { name: 'Vitamin D3 60000 IU', qty: 8, price: 120 },
  ],
  total: 258,
};

export const DecisionToggleScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [sendToChemist, setSendToChemist] = useState(true);

  const handleComplete = () => {
    navigation.navigate('DoctorHome');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Complete Prescription</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryIcon}>📋</Text>
            <Text style={styles.summaryTitle}>Prescription for {prescriptionSummary.patient}</Text>
          </View>

          {prescriptionSummary.medicines.map((med, index) => (
            <View key={index} style={styles.medicineRow}>
              <Text style={styles.medicineName}>{med.name}</Text>
              <Text style={styles.medicineQty}>x{med.qty}</Text>
              <Text style={styles.medicinePrice}>₹{med.price}</Text>
            </View>
          ))}

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{prescriptionSummary.total}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>How should patient get medicines?</Text>

        <TouchableOpacity style={[styles.optionCard, sendToChemist && styles.optionSelected]} onPress={() => setSendToChemist(true)}>
          <View style={styles.optionHeader}>
            <View style={[styles.radio, sendToChemist && styles.radioSelected]}>{sendToChemist && <View style={styles.radioInner} />}</View>
            <View style={[styles.optionIcon, { backgroundColor: '#E8F7EF' }]}><Text style={styles.optionEmoji}>🏪</Text></View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Send to Clinic Chemist</Text>
              <Text style={styles.optionSubtitle}>Medicines will be prepared</Text>
            </View>
          </View>
          {sendToChemist && (
            <View style={styles.optionDetails}>
              <View style={styles.detailRow}><Text style={styles.detailIcon}>✅</Text><Text style={styles.detailText}>Chemist will prepare medicines</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailIcon}>✅</Text><Text style={styles.detailText}>Patient can collect from clinic</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailIcon}>✅</Text><Text style={styles.detailText}>Ready in 10-15 minutes</Text></View>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity style={[styles.optionCard, !sendToChemist && styles.optionSelected]} onPress={() => setSendToChemist(false)}>
          <View style={styles.optionHeader}>
            <View style={[styles.radio, !sendToChemist && styles.radioSelected]}>{!sendToChemist && <View style={styles.radioInner} />}</View>
            <View style={[styles.optionIcon, { backgroundColor: '#E3F0FF' }]}><Text style={styles.optionEmoji}>📱</Text></View>
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Digital Copy Only</Text>
              <Text style={styles.optionSubtitle}>Patient buys from any pharmacy</Text>
            </View>
          </View>
          {!sendToChemist && (
            <View style={styles.optionDetails}>
              <View style={styles.detailRow}><Text style={styles.detailIcon}>✅</Text><Text style={styles.detailText}>Prescription sent to patient app</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailIcon}>✅</Text><Text style={styles.detailText}>Price comparison from multiple stores</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailIcon}>✅</Text><Text style={styles.detailText}>Patient chooses best deal</Text></View>
            </View>
          )}
        </TouchableOpacity>

        {sendToChemist ? (
          <View style={styles.infoBanner}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>The chemist will be notified instantly and medicines will be ready for collection</Text>
          </View>
        ) : (
          <View style={[styles.infoBanner, styles.blueBanner]}>
            <Text style={styles.infoIcon}>💰</Text>
            <Text style={[styles.infoText, styles.blueText]}>Patient can save up to 22% by comparing prices from different pharmacies</Text>
          </View>
        )}

        <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
          <Text style={styles.completeIcon}>{sendToChemist ? '🏪' : '📤'}</Text>
          <Text style={styles.completeButtonText}>{sendToChemist ? 'Send to Chemist' : 'Send Digital Copy'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.cancelLink} onPress={() => navigation.goBack()}>
          <Text style={styles.cancelText}>Cancel & Go Back</Text>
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
  summaryCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  summaryHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#E2EBF5' },
  summaryIcon: { fontSize: 24, marginRight: 10 },
  summaryTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D' },
  medicineRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8 },
  medicineName: { flex: 1, fontSize: 15, color: '#1A365D' },
  medicineQty: { fontSize: 13, color: '#64748B', marginRight: 16 },
  medicinePrice: { fontSize: 15, fontWeight: '600', color: '#1A365D', width: 60, textAlign: 'right' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E2EBF5' },
  totalLabel: { fontSize: 16, fontWeight: '600', color: '#64748B' },
  totalValue: { fontSize: 22, fontWeight: '800', color: '#4CAF7D' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 28, marginBottom: 14 },
  optionCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginBottom: 12, borderWidth: 2, borderColor: '#E2EBF5' },
  optionSelected: { borderColor: '#4A90D9', backgroundColor: '#F0F7FF' },
  optionHeader: { flexDirection: 'row', alignItems: 'center' },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#E2EBF5', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  radioSelected: { borderColor: '#4A90D9' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#4A90D9' },
  optionIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  optionEmoji: { fontSize: 24 },
  optionInfo: { flex: 1 },
  optionTitle: { fontSize: 17, fontWeight: '700', color: '#1A365D' },
  optionSubtitle: { fontSize: 14, color: '#64748B', marginTop: 2 },
  optionDetails: { marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: '#E2EBF5' },
  detailRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  detailIcon: { fontSize: 14, marginRight: 10 },
  detailText: { fontSize: 14, color: '#64748B' },
  infoBanner: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#E8F7EF', borderRadius: 12, padding: 14, marginTop: 8, borderWidth: 1, borderColor: '#4CAF7D' },
  blueBanner: { backgroundColor: '#E3F0FF', borderColor: '#4A90D9' },
  infoIcon: { fontSize: 18, marginRight: 10 },
  infoText: { flex: 1, fontSize: 14, color: '#1A5D3A', lineHeight: 20 },
  blueText: { color: '#2E6AB3' },
  completeButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF7D', borderRadius: 16, paddingVertical: 18, marginTop: 28, shadowColor: '#4CAF7D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  completeIcon: { fontSize: 22, marginRight: 10 },
  completeButtonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  cancelLink: { alignItems: 'center', paddingVertical: 16 },
  cancelText: { fontSize: 15, color: '#64748B' },
  bottomPadding: { height: 20 },
});
