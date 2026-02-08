/**
 * Settings Screen
 * Language, Security, Family Access, Emergency Config
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@data/store';
import { logout, switchRole } from '@data/store/slices/authSlice';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';
import { ScreenHeader, Card, Button } from '@presentation/components/common';

export const SettingsScreen: React.FC = () => {
  const dispatch = useDispatch();
  const { role, phoneNumber } = useSelector((state: RootState) => state.auth);

  const SettingsItem = ({
    title,
    subtitle,
    onPress,
    rightElement,
  }: {
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={styles.settingsItem}
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole="button"
    >
      <View style={styles.settingsContent}>
        <Text style={styles.settingsTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingsSubtitle}>{subtitle}</Text>}
      </View>
      {rightElement || <Text style={styles.chevron}>›</Text>}
    </TouchableOpacity>
  );

  const handleRoleSwitch = () => {
    dispatch(switchRole(role === 'patient' ? 'doctor' : 'patient'));
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Settings" />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* Account */}
        <Text style={styles.sectionHeader}>Account</Text>
        <Card style={styles.section}>
          <SettingsItem
            title="Phone Number"
            subtitle={phoneNumber || '+91 XXXXXXXXXX'}
          />
          <SettingsItem
            title="Current Role"
            subtitle={role === 'patient' ? 'Patient' : 'Doctor'}
            onPress={handleRoleSwitch}
          />
        </Card>

        {/* Language */}
        <Text style={styles.sectionHeader}>Language</Text>
        <Card style={styles.section}>
          <SettingsItem
            title="App Language"
            subtitle="English"
            onPress={() => {}}
          />
        </Card>

        {/* Security */}
        <Text style={styles.sectionHeader}>Security</Text>
        <Card style={styles.section}>
          <SettingsItem
            title="Biometric Login"
            rightElement={<Switch value={false} onValueChange={() => {}} />}
          />
          <SettingsItem title="Change PIN" onPress={() => {}} />
          <SettingsItem title="Session Timeout" subtitle="15 minutes" onPress={() => {}} />
        </Card>

        {/* Family Access */}
        <Text style={styles.sectionHeader}>Family Access</Text>
        <Card style={styles.section}>
          <SettingsItem title="Manage Family Members" onPress={() => {}} />
          <SettingsItem title="Generate Family QR" onPress={() => {}} />
        </Card>

        {/* Emergency */}
        <Text style={styles.sectionHeader}>Emergency</Text>
        <Card style={styles.section}>
          <SettingsItem title="Emergency Contacts" onPress={() => {}} />
          <SettingsItem title="Emergency Card Settings" onPress={() => {}} />
        </Card>

        {/* Logout */}
        <View style={styles.logoutContainer}>
          <Button
            title="Logout"
            onPress={handleLogout}
            variant="danger"
            fullWidth
          />
        </View>

        {/* App Info */}
        <Text style={styles.appInfo}>HealthApp v1.0.0</Text>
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
  content: {
    paddingBottom: Spacing.xxl,
  },
  sectionHeader: {
    ...Typography.label,
    color: Colors.textMuted,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  section: {
    marginHorizontal: Spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  settingsContent: {
    flex: 1,
  },
  settingsTitle: {
    ...Typography.body,
    color: Colors.text,
  },
  settingsSubtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  chevron: {
    ...Typography.h3,
    color: Colors.textMuted,
  },
  logoutContainer: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
  },
  appInfo: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingVertical: Spacing.lg,
  },
});
