/**
 * Reports Screen
 * Medical reports and lab results
 * Light blue medical theme
 * 
 * TODO: Add PDF viewer
 * TODO: Add report upload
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

const reports = [
  { id: '1', name: 'Complete Blood Count', date: '05 Feb 2026', status: 'Normal', type: 'Blood' },
  { id: '2', name: 'HbA1c Test', date: '05 Feb 2026', status: 'Review', type: 'Blood' },
  { id: '3', name: 'Lipid Profile', date: '01 Feb 2026', status: 'Normal', type: 'Blood' },
  { id: '4', name: 'Thyroid Panel', date: '20 Jan 2026', status: 'Normal', type: 'Blood' },
  { id: '5', name: 'Chest X-Ray', date: '15 Jan 2026', status: 'Normal', type: 'Radiology' },
];

export const ReportsScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Medical Reports</Text>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addIcon}>➕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Summary */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{reports.length}</Text>
            <Text style={styles.summaryLabel}>Total Reports</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: '#4CAF7D' }]}>
              {reports.filter(r => r.status === 'Normal').length}
            </Text>
            <Text style={styles.summaryLabel}>Normal</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, { color: '#E5A84D' }]}>
              {reports.filter(r => r.status === 'Review').length}
            </Text>
            <Text style={styles.summaryLabel}>Review</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Reports</Text>

        {reports.map((report) => (
          <TouchableOpacity key={report.id} style={styles.reportCard} activeOpacity={0.7}>
            <View style={styles.reportIcon}>
              <Text style={styles.reportIconText}>{report.type === 'Blood' ? '🩸' : '📷'}</Text>
            </View>
            <View style={styles.reportInfo}>
              <Text style={styles.reportName}>{report.name}</Text>
              <Text style={styles.reportDate}>{report.date}</Text>
            </View>
            <View style={[
              styles.statusBadge,
              report.status === 'Normal' && styles.normalBadge,
              report.status === 'Review' && styles.reviewBadge,
            ]}>
              <Text style={[
                styles.statusText,
                report.status === 'Normal' && styles.normalText,
                report.status === 'Review' && styles.reviewText,
              ]}>{report.status}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.uploadButton} activeOpacity={0.8}>
          <Text style={styles.uploadIcon}>📤</Text>
          <Text style={styles.uploadText}>Upload New Report</Text>
        </TouchableOpacity>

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
  summaryCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  summaryItem: { flex: 1, alignItems: 'center' },
  summaryValue: { fontSize: 28, fontWeight: '800', color: '#4A90D9' },
  summaryLabel: { fontSize: 12, color: '#64748B', marginTop: 4 },
  summaryDivider: { width: 1, height: 40, backgroundColor: '#E2EBF5' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 24, marginBottom: 14 },
  reportCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, padding: 16, marginBottom: 10,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2,
  },
  reportIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  reportIconText: { fontSize: 22 },
  reportInfo: { flex: 1 },
  reportName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  reportDate: { fontSize: 13, color: '#64748B', marginTop: 3 },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10, backgroundColor: '#E2EBF5' },
  normalBadge: { backgroundColor: '#E8F7EF' },
  reviewBadge: { backgroundColor: '#FFF8EB' },
  statusText: { fontSize: 12, fontWeight: '700', color: '#64748B' },
  normalText: { color: '#4CAF7D' },
  reviewText: { color: '#E5A84D' },
  uploadButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E3F0FF',
    borderRadius: 14, padding: 18, marginTop: 16, borderWidth: 2, borderColor: '#4A90D9', borderStyle: 'dashed',
  },
  uploadIcon: { fontSize: 20, marginRight: 10 },
  uploadText: { fontSize: 16, fontWeight: '600', color: '#4A90D9' },
  bottomPadding: { height: 32 },
});
