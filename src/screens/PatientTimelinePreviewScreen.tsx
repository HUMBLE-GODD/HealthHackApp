/**
 * Patient Timeline Preview Screen
 * View patient history before consultation
 * Light blue medical theme
 * 
 * TODO: Connect to patient history API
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
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const patientData = {
  name: 'Tatya',
  age: 45,
  gender: 'Male',
  bloodGroup: 'B+',
  conditions: ['Type 2 Diabetes', 'Hypertension'],
};

const timeline = [
  { id: '1', date: '05 Feb 2026', type: 'Lab Report', title: 'HbA1c Test', result: '7.2%' },
  { id: '2', date: '01 Feb 2026', type: 'Consultation', title: 'Follow-up Visit', result: 'Medication adjusted' },
  { id: '3', date: '15 Jan 2026', type: 'Lab Report', title: 'Blood Sugar', result: '142 mg/dL' },
  { id: '4', date: '10 Jan 2026', type: 'Prescription', title: 'Metformin 500mg', result: 'Started' },
];

export const PatientTimelinePreviewScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Patient Overview</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Patient Card */}
        <View style={styles.patientCard}>
          <View style={styles.patientHeader}>
            <View style={styles.patientAvatar}>
              <Text style={styles.avatarText}>{patientData.name[0]}</Text>
            </View>
            <View style={styles.patientInfo}>
              <Text style={styles.patientName}>{patientData.name}</Text>
              <Text style={styles.patientMeta}>{patientData.gender}, {patientData.age} yrs • {patientData.bloodGroup}</Text>
            </View>
          </View>
          <View style={styles.conditionsRow}>
            {patientData.conditions.map((cond, i) => (
              <View key={i} style={styles.conditionBadge}>
                <Text style={styles.conditionText}>{cond}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Timeline */}
        <Text style={styles.sectionTitle}>Medical Timeline</Text>

        {timeline.map((item, index) => (
          <View key={item.id} style={styles.timelineItem}>
            <View style={styles.timelineLeft}>
              <View style={styles.timelineDot} />
              {index < timeline.length - 1 && <View style={styles.timelineLine} />}
            </View>
            <View style={styles.timelineContent}>
              <Text style={styles.timelineDate}>{item.date}</Text>
              <View style={styles.timelineCard}>
                <View style={styles.typeIcon}>
                  <Text style={styles.typeIconText}>
                    {item.type === 'Lab Report' ? '🩸' : item.type === 'Consultation' ? '👨‍⚕️' : '💊'}
                  </Text>
                </View>
                <View style={styles.timelineInfo}>
                  <Text style={styles.timelineType}>{item.type}</Text>
                  <Text style={styles.timelineTitle}>{item.title}</Text>
                  <Text style={styles.timelineResult}>{item.result}</Text>
                </View>
              </View>
            </View>
          </View>
        ))}

        {/* Start Consultation Button */}
        <TouchableOpacity 
          style={styles.startButton}
          onPress={() => navigation.navigate('CapturePrescription')}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonIcon}>➕</Text>
          <Text style={styles.startButtonText}>Start Consultation</Text>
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
  patientCard: { backgroundColor: '#FFFFFF', borderRadius: 18, padding: 20, marginTop: 16, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.08, shadowRadius: 10, elevation: 4 },
  patientHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  patientAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { fontSize: 24, fontWeight: '700', color: '#FFFFFF' },
  patientInfo: { flex: 1 },
  patientName: { fontSize: 22, fontWeight: '700', color: '#1A365D' },
  patientMeta: { fontSize: 14, color: '#64748B', marginTop: 3 },
  conditionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  conditionBadge: { backgroundColor: '#FFF8EB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#E5A84D' },
  conditionText: { fontSize: 13, fontWeight: '600', color: '#E5A84D' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1A365D', marginTop: 28, marginBottom: 16 },
  timelineItem: { flexDirection: 'row', marginBottom: 4 },
  timelineLeft: { alignItems: 'center', width: 24, marginRight: 12 },
  timelineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#4A90D9' },
  timelineLine: { width: 2, flex: 1, backgroundColor: '#E2EBF5', marginTop: 4 },
  timelineContent: { flex: 1, paddingBottom: 20 },
  timelineDate: { fontSize: 12, color: '#64748B', marginBottom: 8 },
  timelineCard: { flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: 12, padding: 14, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  typeIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  typeIconText: { fontSize: 20 },
  timelineInfo: { flex: 1 },
  timelineType: { fontSize: 11, fontWeight: '600', color: '#64748B' },
  timelineTitle: { fontSize: 15, fontWeight: '600', color: '#1A365D', marginTop: 2 },
  timelineResult: { fontSize: 13, color: '#4A90D9', marginTop: 3 },
  startButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#4CAF7D', borderRadius: 16, paddingVertical: 18, marginTop: 20, shadowColor: '#4CAF7D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  startButtonIcon: { fontSize: 20, marginRight: 10, color: '#FFFFFF' },
  startButtonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  bottomPadding: { height: 32 },
});
