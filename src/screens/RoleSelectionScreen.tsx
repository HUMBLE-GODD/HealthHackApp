/**
 * Role Selection Screen
 * Entry point - choose Patient or Doctor mode
 * Light blue medical theme
 * 
 * TODO: Add biometric authentication
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const RoleSelectionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F7FF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoIcon}>🏥</Text>
        </View>
        <Text style={styles.appName}>HealthApp</Text>
        <Text style={styles.tagline}>Your Health, Simplified</Text>
      </View>

      {/* Role Cards */}
      <View style={styles.cardsContainer}>
        <Text style={styles.selectLabel}>Select your role</Text>

        <TouchableOpacity 
          style={styles.roleCard}
          onPress={() => navigation.navigate('PatientDashboard')}
          activeOpacity={0.8}
        >
          <View style={styles.roleIcon}>
            <Text style={styles.roleIconText}>👤</Text>
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>Patient</Text>
            <Text style={styles.roleSubtitle}>Access health records, chat with doctor</Text>
          </View>
          <View style={styles.roleArrow}>
            <Text style={styles.roleArrowText}>→</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.roleCard, styles.doctorCard]}
          onPress={() => navigation.navigate('DoctorLogin')}
          activeOpacity={0.8}
        >
          <View style={[styles.roleIcon, styles.doctorRoleIcon]}>
            <Text style={styles.roleIconText}>👨‍⚕️</Text>
          </View>
          <View style={styles.roleInfo}>
            <Text style={styles.roleTitle}>Doctor</Text>
            <Text style={styles.roleSubtitle}>Manage patients, consultations</Text>
          </View>
          <View style={styles.roleArrow}>
            <Text style={styles.roleArrowText}>→</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.securityBadge}>
          <Text style={styles.securityIcon}>🔒</Text>
          <Text style={styles.securityText}>HIPAA Compliant • Data Encrypted</Text>
        </View>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F7FF',
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
  },
  logo: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  logoIcon: {
    fontSize: 44,
  },
  appName: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A365D',
    marginTop: 20,
  },
  tagline: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 6,
  },
  cardsContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  selectLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  roleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
    marginBottom: 16,
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#E2EBF5',
  },
  doctorCard: {
    borderColor: '#4A90D9',
    borderWidth: 2,
  },
  roleIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#E3F0FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 18,
  },
  doctorRoleIcon: {
    backgroundColor: '#E3F0FF',
  },
  roleIconText: {
    fontSize: 32,
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A365D',
  },
  roleSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
    lineHeight: 20,
  },
  roleArrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E3F0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  roleArrowText: {
    fontSize: 22,
    color: '#4A90D9',
  },
  footer: {
    alignItems: 'center',
    paddingBottom: 30,
    paddingTop: 20,
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 30,
    shadowColor: '#1A365D',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  securityIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  securityText: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '500',
  },
  versionText: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 16,
  },
});
