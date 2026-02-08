/**
 * Patient Dashboard Screen
 * Main landing page for patient mode
 * Light blue medical theme
 * 
 * TODO: Add real patient data from backend
 * TODO: Add appointment scheduling
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Mock data
const stats = [
  { label: 'Next Appointment', value: 'Today, 4 PM', icon: '📅' },
  { label: 'Active Medicines', value: '4', icon: '💊' },
  { label: 'Reports Pending', value: '1', icon: '📋' },
];

const features = [
  { id: 'emergency', icon: '🚨', title: 'Emergency Card', screen: 'EmergencyCard' },
  { id: 'medicines', icon: '💊', title: 'Medicines', screen: 'Medicines' },
  { id: 'reports', icon: '📊', title: 'Reports', screen: 'Reports' },
  { id: 'chat', icon: '💬', title: 'Chat', screen: 'Chat' },
  { id: 'prescription', icon: '📄', title: 'Prescription', screen: 'PrescriptionUpload' },
  { id: 'settings', icon: '⚙️', title: 'Settings', screen: 'Settings' },
];

export const PatientDashboardScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F7FF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>T</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.greeting}>Good Morning 👋</Text>
            <Text style={styles.userName}>Tatya</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.notifButton}>
            <Text style={styles.notifIcon}>🔔</Text>
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Emergency Quick Access */}
        <TouchableOpacity 
          style={styles.emergencyCard}
          onPress={() => navigation.navigate('EmergencyCard')}
        >
          <View style={styles.emergencyIcon}>
            <Text style={styles.emergencyIconText}>🚨</Text>
          </View>
          <View style={styles.emergencyInfo}>
            <Text style={styles.emergencyTitle}>Emergency Card</Text>
            <Text style={styles.emergencySubtitle}>Quick access to vital info</Text>
          </View>
          <Text style={styles.emergencyArrow}>→</Text>
        </TouchableOpacity>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Features Grid */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.featuresGrid}>
          {features.map((feature) => (
            <TouchableOpacity 
              key={feature.id}
              style={styles.featureCard}
              onPress={() => navigation.navigate(feature.screen as any)}
            >
              <View style={styles.featureIcon}>
                <Text style={styles.featureIconText}>{feature.icon}</Text>
              </View>
              <Text style={styles.featureTitle}>{feature.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Health Hub Link */}
        <TouchableOpacity 
          style={styles.hubCard}
          onPress={() => navigation.navigate('HealthHub')}
        >
          <Text style={styles.hubIcon}>🏥</Text>
          <View style={styles.hubInfo}>
            <Text style={styles.hubTitle}>Health Hub</Text>
            <Text style={styles.hubSubtitle}>All services in one place</Text>
          </View>
          <Text style={styles.hubArrow}>→</Text>
        </TouchableOpacity>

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
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#F0F7FF',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#4A90D9',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  headerInfo: {
    justifyContent: 'center',
  },
  greeting: {
    fontSize: 14,
    color: '#64748B',
  },
  userName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A365D',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  notifButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  notifIcon: {
    fontSize: 20,
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#E06469',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E06469',
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  emergencyIcon: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#FFF0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  emergencyIconText: {
    fontSize: 26,
  },
  emergencyInfo: {
    flex: 1,
  },
  emergencyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A365D',
  },
  emergencySubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  emergencyArrow: {
    fontSize: 20,
    color: '#E06469',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  statIcon: {
    fontSize: 22,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A365D',
  },
  statLabel: {
    fontSize: 10,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A365D',
    marginTop: 24,
    marginBottom: 14,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  featureCard: {
    width: '31%',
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
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#E3F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A365D',
    textAlign: 'center',
  },
  hubCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F0FF',
    borderRadius: 16,
    padding: 18,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#4A90D9',
  },
  hubIcon: {
    fontSize: 32,
    marginRight: 14,
  },
  hubInfo: {
    flex: 1,
  },
  hubTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A365D',
  },
  hubSubtitle: {
    fontSize: 13,
    color: '#4A90D9',
    marginTop: 2,
  },
  hubArrow: {
    fontSize: 20,
    color: '#4A90D9',
  },
  bottomPadding: {
    height: 32,
  },
});
