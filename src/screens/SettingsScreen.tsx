/**
 * Settings Screen
 * App settings and user preferences
 * Light blue medical theme
 * 
 * TODO: Connect to user authentication
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const SettingItem = ({ 
  icon, title, subtitle, hasSwitch = false, switchValue = false, hasArrow = true, onPress,
}: { 
  icon: string; title: string; subtitle?: string; hasSwitch?: boolean; switchValue?: boolean; hasArrow?: boolean; onPress?: () => void;
}) => (
  <TouchableOpacity style={styles.settingItem} onPress={onPress} disabled={hasSwitch} activeOpacity={0.7}>
    <View style={styles.settingIcon}>
      <Text style={styles.settingIconText}>{icon}</Text>
    </View>
    <View style={styles.settingInfo}>
      <Text style={styles.settingTitle}>{title}</Text>
      {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
    </View>
    {hasSwitch ? (
      <Switch value={switchValue} onValueChange={() => {}} trackColor={{ false: '#E2EBF5', true: '#4A90D9' }} thumbColor={switchValue ? '#FFFFFF' : '#f4f3f4'} />
    ) : hasArrow ? (
      <View style={styles.arrowContainer}><Text style={styles.settingArrow}>›</Text></View>
    ) : null}
  </TouchableOpacity>
);

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <TouchableOpacity style={styles.profileCard} activeOpacity={0.8}>
          <View style={styles.profileAvatar}><Text style={styles.avatarText}>T</Text></View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>Tatya</Text>
            <Text style={styles.profileEmail}>tatya@email.com</Text>
            <Text style={styles.profilePhone}>+91 98765 43210</Text>
          </View>
          <View style={styles.editBadge}><Text style={styles.editBadgeText}>Edit</Text></View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>ACCOUNT</Text>
        <View style={styles.settingsGroup}>
          <SettingItem icon="👤" title="Personal Information" subtitle="Name, DOB, Gender, Address" />
          <SettingItem icon="🔒" title="Privacy & Security" subtitle="Password, PIN, Biometrics" />
          <SettingItem icon="👨‍👩‍👧" title="Family Access" subtitle="Manage linked accounts" />
          <SettingItem icon="🏥" title="Medical Profile" subtitle="Health info, allergies" />
        </View>

        <Text style={styles.sectionTitle}>NOTIFICATIONS</Text>
        <View style={styles.settingsGroup}>
          <SettingItem icon="🔔" title="Push Notifications" hasSwitch switchValue={true} />
          <SettingItem icon="💊" title="Medicine Reminders" hasSwitch switchValue={true} />
          <SettingItem icon="📅" title="Appointment Alerts" hasSwitch switchValue={true} />
          <SettingItem icon="📧" title="Email Updates" hasSwitch switchValue={false} />
        </View>

        <Text style={styles.sectionTitle}>APP SETTINGS</Text>
        <View style={styles.settingsGroup}>
          <SettingItem icon="🌐" title="Language" subtitle="English (India)" />
          <SettingItem icon="🌙" title="Dark Mode" hasSwitch switchValue={false} />
          <SettingItem icon="🔤" title="Text Size" subtitle="Medium" />
        </View>

        <Text style={styles.sectionTitle}>SUPPORT</Text>
        <View style={styles.settingsGroup}>
          <SettingItem icon="❓" title="Help & FAQ" />
          <SettingItem icon="📞" title="Contact Support" subtitle="24x7 helpline" />
          <SettingItem icon="⭐" title="Rate the App" />
        </View>

        <TouchableOpacity style={styles.logoutButton} activeOpacity={0.8}>
          <Text style={styles.logoutIcon}>🚪</Text>
          <Text style={styles.logoutButtonText}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.appInfo}>
          <Text style={styles.appName}>HealthApp</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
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
  placeholder: { width: 42 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  profileCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 18, padding: 18, marginTop: 16,
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3,
  },
  profileAvatar: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { fontSize: 24, fontWeight: '700', color: '#FFFFFF' },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 20, fontWeight: '700', color: '#1A365D' },
  profileEmail: { fontSize: 14, color: '#64748B', marginTop: 3 },
  profilePhone: { fontSize: 14, color: '#64748B', marginTop: 2 },
  editBadge: { backgroundColor: '#E3F0FF', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  editBadgeText: { fontSize: 14, fontWeight: '600', color: '#4A90D9' },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#64748B', marginTop: 28, marginBottom: 10, letterSpacing: 0.8 },
  settingsGroup: {
    backgroundColor: '#FFFFFF', borderRadius: 16, overflow: 'hidden',
    shadowColor: '#1A365D', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  settingItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#E2EBF5' },
  settingIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  settingIconText: { fontSize: 22 },
  settingInfo: { flex: 1 },
  settingTitle: { fontSize: 16, color: '#1A365D', fontWeight: '500' },
  settingSubtitle: { fontSize: 13, color: '#64748B', marginTop: 3 },
  arrowContainer: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  settingArrow: { fontSize: 20, color: '#4A90D9', fontWeight: '300' },
  logoutButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FFF0F0',
    borderRadius: 14, padding: 18, marginTop: 28, borderWidth: 1, borderColor: '#E06469',
  },
  logoutIcon: { fontSize: 20, marginRight: 10 },
  logoutButtonText: { fontSize: 17, fontWeight: '600', color: '#E06469' },
  appInfo: { alignItems: 'center', marginTop: 28, paddingBottom: 8 },
  appName: { fontSize: 18, fontWeight: '700', color: '#1A365D' },
  appVersion: { fontSize: 14, color: '#94A3B8', marginTop: 4 },
  bottomPadding: { height: 32 },
});
