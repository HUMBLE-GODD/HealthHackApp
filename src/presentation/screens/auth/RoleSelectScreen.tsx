/**
 * Role Selection Screen
 * User selects Patient or Doctor role after OTP verification
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { Button } from '@presentation/components/common';
import { loginSuccess, UserRole } from '@data/store/slices/authSlice';

export const RoleSelectScreen: React.FC = () => {
  const dispatch = useDispatch();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = () => {
    if (!selectedRole) return;

    setIsLoading(true);

    // Simulate login completion
    setTimeout(() => {
      dispatch(
        loginSuccess({
          userId: 'user-' + Date.now(),
          phoneNumber: '9876543210',
          role: selectedRole,
          token: 'mock-token-' + Date.now(),
          sessionExpiry: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
        })
      );
      setIsLoading(false);
    }, 500);
  };

  const RoleCard = ({
    role,
    title,
    description,
    icon,
  }: {
    role: UserRole;
    title: string;
    description: string;
    icon: string;
  }) => (
    <TouchableOpacity
      style={[
        styles.roleCard,
        selectedRole === role && styles.roleCardSelected,
      ]}
      onPress={() => setSelectedRole(role)}
      accessibilityRole="radio"
      accessibilityState={{ selected: selectedRole === role }}
      accessibilityLabel={`${title}: ${description}`}
    >
      <Text style={styles.roleIcon}>{icon}</Text>
      <Text style={[styles.roleTitle, selectedRole === role && styles.roleTitleSelected]}>
        {title}
      </Text>
      <Text style={styles.roleDescription}>{description}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>How will you use HealthApp?</Text>
          <Text style={styles.subtitle}>
            You can switch roles later from Settings
          </Text>
        </View>

        {/* Role Options */}
        <View style={styles.roles}>
          <RoleCard
            role="patient"
            title="I am a Patient"
            description="Manage my health records, medicines, and communicate with doctors"
            icon="🩺"
          />
          <RoleCard
            role="doctor"
            title="I am a Doctor"
            description="View patient records, create prescriptions, and provide consultations"
            icon="👨‍⚕️"
          />
        </View>

        {/* Continue Button */}
        <View style={styles.footer}>
          <Button
            title="Continue"
            onPress={handleContinue}
            disabled={!selectedRole}
            loading={isLoading}
            fullWidth
            size="large"
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    marginTop: Spacing.xxl,
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  roles: {
    flex: 1,
    gap: Spacing.md,
  },
  roleCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
  },
  roleCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.background,
    ...Shadow.md,
  },
  roleIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  roleTitle: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  roleTitleSelected: {
    color: Colors.primary,
  },
  roleDescription: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    paddingVertical: Spacing.xl,
  },
});
