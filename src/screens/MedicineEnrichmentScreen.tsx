/**
 * Medicine Enrichment Screen
 * Shows medicine details, salt, and cheaper alternatives
 * Light blue medical theme
 * 
 * TODO: Connect to medicine database API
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

const medicineData = {
  brand: 'Metformin SR',
  manufacturer: 'USV Ltd',
  salt: 'Metformin Hydrochloride',
  dosage: '500mg',
  price: 45,
  use: 'Used for Type 2 Diabetes to control blood sugar levels',
  sideEffects: ['Nausea', 'Stomach upset', 'Diarrhea'],
};

const alternatives = [
  { id: '1', name: 'Glycomet SR', manufacturer: 'USV', price: 42, savings: 7 },
  { id: '2', name: 'Glucophage', manufacturer: 'Merck', price: 38, savings: 15 },
  { id: '3', name: 'Obimet SR', manufacturer: 'Zydus', price: 35, savings: 22 },
];

export const MedicineEnrichmentScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medicine Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.medicineCard}>
          <View style={styles.medicineHeader}>
            <View style={styles.pillIcon}><Text style={styles.pillEmoji}>💊</Text></View>
            <View style={styles.medicineInfo}>
              <Text style={styles.brandName}>{medicineData.brand}</Text>
              <Text style={styles.manufacturer}>{medicineData.manufacturer}</Text>
            </View>
            <View style={styles.priceTag}>
              <Text style={styles.priceLabel}>MRP</Text>
              <Text style={styles.priceValue}>₹{medicineData.price}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Salt Composition</Text>
            <View style={styles.saltBadge}><Text style={styles.saltText}>{medicineData.salt} ({medicineData.dosage})</Text></View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Uses</Text>
            <Text style={styles.useText}>{medicineData.use}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Common Side Effects</Text>
            <View style={styles.effectsRow}>
              {medicineData.sideEffects.map((effect, i) => (
                <View key={i} style={styles.effectBadge}><Text style={styles.effectText}>{effect}</Text></View>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.alternativesHeader}>
          <Text style={styles.alternativesTitle}>💰 Cheaper Alternatives</Text>
          <Text style={styles.alternativesSubtitle}>Same salt composition, lower price</Text>
        </View>

        {alternatives.map((alt) => (
          <TouchableOpacity key={alt.id} style={styles.alternativeCard}>
            <View style={styles.altInfo}>
              <Text style={styles.altName}>{alt.name}</Text>
              <Text style={styles.altManufacturer}>{alt.manufacturer}</Text>
            </View>
            <View style={styles.altPricing}>
              <Text style={styles.altPrice}>₹{alt.price}</Text>
              <View style={styles.savingsBadge}><Text style={styles.savingsText}>Save ₹{alt.savings}</Text></View>
            </View>
            <TouchableOpacity style={styles.selectAltButton}><Text style={styles.selectAltText}>Use</Text></TouchableOpacity>
          </TouchableOpacity>
        ))}

        <View style={styles.comparisonCard}>
          <Text style={styles.comparisonTitle}>Total Savings Possible</Text>
          <View style={styles.comparisonRow}>
            <View style={styles.comparisonItem}><Text style={styles.comparisonLabel}>Original</Text><Text style={styles.originalPrice}>₹45</Text></View>
            <Text style={styles.arrowIcon}>→</Text>
            <View style={styles.comparisonItem}><Text style={styles.comparisonLabel}>Alternative</Text><Text style={styles.newPrice}>₹35</Text></View>
            <View style={styles.savingsHighlight}><Text style={styles.savingsAmount}>₹10</Text><Text style={styles.savingsPercent}>22% OFF</Text></View>
          </View>
        </View>

        <TouchableOpacity style={styles.doneButton} onPress={() => navigation.goBack()}>
          <Text style={styles.doneButtonText}>Done</Text>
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
  medicineCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 20, marginTop: 16, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 4 },
  medicineHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  pillIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  pillEmoji: { fontSize: 28 },
  medicineInfo: { flex: 1 },
  brandName: { fontSize: 22, fontWeight: '700', color: '#1A365D' },
  manufacturer: { fontSize: 14, color: '#64748B', marginTop: 2 },
  priceTag: { backgroundColor: '#E3F0FF', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  priceLabel: { fontSize: 10, color: '#64748B' },
  priceValue: { fontSize: 18, fontWeight: '700', color: '#4A90D9' },
  section: { marginBottom: 16 },
  sectionLabel: { fontSize: 13, fontWeight: '600', color: '#64748B', marginBottom: 8 },
  saltBadge: { backgroundColor: '#E8F7EF', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10, alignSelf: 'flex-start' },
  saltText: { fontSize: 15, fontWeight: '600', color: '#4CAF7D' },
  useText: { fontSize: 15, color: '#1A365D', lineHeight: 22 },
  effectsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  effectBadge: { backgroundColor: '#FFF8EB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 14 },
  effectText: { fontSize: 13, color: '#E5A84D' },
  alternativesHeader: { marginTop: 28, marginBottom: 14 },
  alternativesTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D' },
  alternativesSubtitle: { fontSize: 14, color: '#64748B', marginTop: 2 },
  alternativeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, marginBottom: 10, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  altInfo: { flex: 1 },
  altName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  altManufacturer: { fontSize: 13, color: '#64748B', marginTop: 2 },
  altPricing: { alignItems: 'flex-end', marginRight: 12 },
  altPrice: { fontSize: 18, fontWeight: '700', color: '#4CAF7D' },
  savingsBadge: { backgroundColor: '#E8F7EF', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, marginTop: 4 },
  savingsText: { fontSize: 11, fontWeight: '600', color: '#4CAF7D' },
  selectAltButton: { backgroundColor: '#4A90D9', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 },
  selectAltText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
  comparisonCard: { backgroundColor: '#E8F7EF', borderRadius: 16, padding: 18, marginTop: 16, borderWidth: 1, borderColor: '#4CAF7D' },
  comparisonTitle: { fontSize: 14, fontWeight: '600', color: '#1A5D3A', marginBottom: 12, textAlign: 'center' },
  comparisonRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  comparisonItem: { alignItems: 'center' },
  comparisonLabel: { fontSize: 11, color: '#64748B' },
  originalPrice: { fontSize: 20, fontWeight: '700', color: '#64748B', textDecorationLine: 'line-through' },
  arrowIcon: { fontSize: 20, color: '#4CAF7D' },
  newPrice: { fontSize: 20, fontWeight: '700', color: '#4CAF7D' },
  savingsHighlight: { backgroundColor: '#4CAF7D', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  savingsAmount: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  savingsPercent: { fontSize: 10, fontWeight: '600', color: 'rgba(255,255,255,0.9)' },
  doneButton: { backgroundColor: '#4A90D9', borderRadius: 14, paddingVertical: 16, alignItems: 'center', marginTop: 24 },
  doneButtonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  bottomPadding: { height: 32 },
});
