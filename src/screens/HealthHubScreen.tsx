/**
 * Health Hub Screen
 * All services organized by category
 * Light blue medical theme
 * 
 * TODO: Add deep linking to all features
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

const FeatureSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.sectionGrid}>{children}</View>
  </View>
);

const FeatureItem = ({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: string;
  title: string;
  subtitle: string;
  onPress: () => void;
}) => (
  <TouchableOpacity style={styles.featureItem} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.featureIcon}>
      <Text style={styles.featureIconText}>{icon}</Text>
    </View>
    <Text style={styles.featureTitle}>{title}</Text>
    <Text style={styles.featureSubtitle}>{subtitle}</Text>
  </TouchableOpacity>
);

export const HealthHubScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Health Hub</Text>
          <Text style={styles.headerSubtitle}>All services in one place</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <FeatureSection title="👨‍⚕️ Care & Consultation">
          <FeatureItem icon="💬" title="Chat" subtitle="Message doctor" onPress={() => navigation.navigate('Chat')} />
          <FeatureItem icon="📹" title="Video Call" subtitle="Virtual consult" onPress={() => navigation.navigate('Chat')} />
          <FeatureItem icon="📄" title="Prescription" subtitle="Upload & scan" onPress={() => navigation.navigate('PrescriptionUpload')} />
        </FeatureSection>

        <FeatureSection title="📋 Health Records">
          <FeatureItem icon="📊" title="Reports" subtitle="Lab results" onPress={() => navigation.navigate('Reports')} />
          <FeatureItem icon="💊" title="Medicines" subtitle="Track meds" onPress={() => navigation.navigate('Medicines')} />
          <FeatureItem icon="📅" title="Timeline" subtitle="Health history" onPress={() => navigation.navigate('Reports')} />
        </FeatureSection>

        <FeatureSection title="🛡️ Safety & Emergency">
          <FeatureItem icon="🚨" title="Emergency" subtitle="Quick access" onPress={() => navigation.navigate('EmergencyCard')} />
          <FeatureItem icon="👨‍👩‍👧" title="Family" subtitle="Share access" onPress={() => navigation.navigate('Settings')} />
          <FeatureItem icon="📱" title="QR Code" subtitle="Quick share" onPress={() => navigation.navigate('Settings')} />
        </FeatureSection>

        <FeatureSection title="🔧 Tools & Settings">
          <FeatureItem icon="🩺" title="Doctor" subtitle="Doctor mode" onPress={() => navigation.navigate('DoctorDashboard')} />
          <FeatureItem icon="🏥" title="Hospitals" subtitle="Find nearby" onPress={() => navigation.navigate('PatientDashboard')} />
          <FeatureItem icon="⚙️" title="Settings" subtitle="Preferences" onPress={() => navigation.navigate('Settings')} />
        </FeatureSection>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoIcon}>💡</Text>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Your data is secure</Text>
            <Text style={styles.infoText}>
              All medical data is encrypted and stored securely following HIPAA guidelines.
            </Text>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F7FF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2EBF5',
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E3F0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#1A365D',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A365D',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  placeholder: {
    width: 42,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A365D',
    marginBottom: 14,
  },
  sectionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  featureItem: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  featureIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#E3F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureIconText: {
    fontSize: 26,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A365D',
    textAlign: 'center',
  },
  featureSubtitle: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 3,
    textAlign: 'center',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E3F0FF',
    borderRadius: 14,
    padding: 16,
    marginTop: 28,
    borderWidth: 1,
    borderColor: '#4A90D9',
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 14,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A365D',
    marginBottom: 4,
  },
  infoText: {
    fontSize: 13,
    color: '#4A90D9',
    lineHeight: 19,
  },
  bottomPadding: {
    height: 32,
  },
});
