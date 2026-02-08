/**
 * Profile Screen
 * Patient profile and settings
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
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { ScreenHeader, Card, Button } from '@presentation/components/common';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';
import { mockPatientProfile, mockEmergencyData } from '@data/mock';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();

  const menuSections = [
    {
      title: 'Health',
      items: [
        { icon: '🚨', label: 'Emergency Info', action: () => navigation.navigate('Emergency') },
        { icon: '👨‍👩‍👧', label: 'Family Access', action: () => navigation.navigate('FamilyAccess') },
        { icon: '💊', label: 'My Medications', action: () => navigation.navigate('MedicineReminder') },
        { icon: '📋', label: 'Health Reports', action: () => navigation.navigate('Reports') },
      ],
    },
    {
      title: 'Sharing',
      items: [
        { icon: '📱', label: 'Generate QR Code', action: () => navigation.navigate('QRGenerate') },
        { icon: '📤', label: 'Export Health Data', action: () => {} },
        { icon: '🔗', label: 'Linked Devices', action: () => {} },
      ],
    },
    {
      title: 'Settings',
      items: [
        { icon: '🔔', label: 'Notifications', action: () => {} },
        { icon: '🌙', label: 'Dark Mode', action: () => {}, toggle: true },
        { icon: '🌐', label: 'Language', subtitle: 'English', action: () => {} },
        { icon: '🔐', label: 'Privacy & Security', action: () => {} },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: '❓', label: 'Help & FAQ', action: () => {} },
        { icon: '📞', label: 'Contact Support', action: () => {} },
        { icon: '⭐', label: 'Rate the App', action: () => {} },
        { icon: 'ℹ️', label: 'About', action: () => {} },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Profile" />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <View style={styles.section}>
          <Card style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {mockPatientProfile.name.charAt(0)}
                </Text>
              </View>
              <TouchableOpacity style={styles.editAvatarButton}>
                <Text style={styles.editAvatarText}>✏️</Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.profileName}>{mockPatientProfile.name}</Text>
            <Text style={styles.profileDetails}>
              {mockPatientProfile.age} years • {mockPatientProfile.gender} • {mockEmergencyData.bloodGroup}
            </Text>
            
            <View style={styles.profileStats}>
              <View style={styles.profileStat}>
                <Text style={styles.statValue}>3</Text>
                <Text style={styles.statLabel}>Conditions</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.statValue}>4</Text>
                <Text style={styles.statLabel}>Medications</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.profileStat}>
                <Text style={styles.statValue}>2</Text>
                <Text style={styles.statLabel}>Family</Text>
              </View>
            </View>

            <Button
              title="Edit Profile"
              variant="outline"
              fullWidth
              onPress={() => {}}
            />
          </Card>
        </View>

        {/* Contact Info */}
        <View style={styles.section}>
          <Card style={styles.contactCard}>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📱</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Phone</Text>
                <Text style={styles.contactValue}>{mockPatientProfile.phone}</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📧</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Email</Text>
                <Text style={styles.contactValue}>{mockPatientProfile.email}</Text>
              </View>
            </View>
            <View style={styles.contactItem}>
              <Text style={styles.contactIcon}>📍</Text>
              <View style={styles.contactInfo}>
                <Text style={styles.contactLabel}>Address</Text>
                <Text style={styles.contactValue}>{mockPatientProfile.address}</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Menu Sections */}
        {menuSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Card style={styles.menuCard}>
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  style={[
                    styles.menuItem,
                    itemIndex < section.items.length - 1 && styles.menuItemBorder,
                  ]}
                  onPress={item.action}
                >
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <View style={styles.menuInfo}>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    {item.subtitle && (
                      <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                    )}
                  </View>
                  <Text style={styles.menuArrow}>›</Text>
                </TouchableOpacity>
              ))}
            </Card>
          </View>
        ))}

        {/* Logout */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.logoutButton}>
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>HealthApp v1.0.0</Text>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.label,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.sm,
  },
  profileCard: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 42,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  editAvatarText: {
    fontSize: 14,
  },
  profileName: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  profileDetails: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  profileStats: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
    width: '100%',
  },
  profileStat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...Typography.h3,
    color: Colors.primary,
    fontWeight: '700',
  },
  statLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.borderLight,
  },
  contactCard: {},
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  contactIcon: {
    fontSize: 20,
    marginRight: Spacing.md,
  },
  contactInfo: {
    flex: 1,
  },
  contactLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  contactValue: {
    ...Typography.body,
    color: Colors.text,
    marginTop: 2,
  },
  menuCard: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  menuIcon: {
    fontSize: 20,
    marginRight: Spacing.md,
  },
  menuInfo: {
    flex: 1,
  },
  menuLabel: {
    ...Typography.body,
    color: Colors.text,
  },
  menuSubtitle: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  menuArrow: {
    fontSize: 24,
    color: Colors.textMuted,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.emergencyBackground,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  logoutIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
  },
  logoutText: {
    ...Typography.bodyLarge,
    color: Colors.critical,
    fontWeight: '600',
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
  },
  versionText: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
