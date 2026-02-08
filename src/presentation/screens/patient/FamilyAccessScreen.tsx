/**
 * Family Access Screen
 * Manage family member permissions and access
 */

import React, { useState } from 'react';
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
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { ScreenHeader, Card, Button, EmptyState } from '@presentation/components/common';
import { mockFamilyMembers } from '@data/mock';

export const FamilyAccessScreen: React.FC = () => {
  const navigation = useNavigation();
  const [members, setMembers] = useState(mockFamilyMembers);

  const togglePermission = (memberId: string, permission: string) => {
    // TODO: Implement actual permission toggle
    console.log('Toggle permission:', memberId, permission);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Family Access"
        onBack={() => navigation.goBack()}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Info Banner */}
        <View style={styles.section}>
          <Card style={styles.infoBanner}>
            <Text style={styles.infoIcon}>👨‍👩‍👧</Text>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>
                Control who can access your health data
              </Text>
              <Text style={styles.infoDesc}>
                Family members can help manage your health records with your permission.
              </Text>
            </View>
          </Card>
        </View>

        {/* Add Family Member */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addIcon}>➕</Text>
            <Text style={styles.addText}>Add Family Member</Text>
          </TouchableOpacity>
        </View>

        {/* Family Members */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connected Members</Text>
          
          {members.length === 0 ? (
            <EmptyState
              icon="👨‍👩‍👧"
              title="No Family Members"
              description="Add family members to share your health data with them"
              actionLabel="Add Member"
              onAction={() => {}}
            />
          ) : (
            members.map((member) => (
              <Card key={member.id} style={styles.memberCard}>
                <View style={styles.memberHeader}>
                  <View style={styles.memberAvatar}>
                    <Text style={styles.avatarText}>{member.name.charAt(0)}</Text>
                  </View>
                  <View style={styles.memberInfo}>
                    <Text style={styles.memberName}>{member.name}</Text>
                    <Text style={styles.memberRelation}>{member.relationship}</Text>
                    <Text style={styles.memberSince}>
                      Connected since {new Date(member.linkedDate).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </Text>
                  </View>
                  <View style={[styles.accessBadge, {
                    backgroundColor: member.accessLevel === 'full' ? Colors.success : Colors.warning
                  }]}>
                    <Text style={styles.accessBadgeText}>
                      {member.accessLevel === 'full' ? 'Full Access' : 'Limited'}
                    </Text>
                  </View>
                </View>

                <View style={styles.permissionsList}>
                  <Text style={styles.permissionsTitle}>Permissions</Text>
                  
                  <View style={styles.permissionItem}>
                    <View style={styles.permissionInfo}>
                      <Text style={styles.permissionIcon}>📋</Text>
                      <Text style={styles.permissionLabel}>View Medical Records</Text>
                    </View>
                    <Switch
                      value={member.permissions.includes('view_records')}
                      onValueChange={() => togglePermission(member.id, 'view_records')}
                      trackColor={{ true: Colors.success, false: Colors.border }}
                    />
                  </View>

                  <View style={styles.permissionItem}>
                    <View style={styles.permissionInfo}>
                      <Text style={styles.permissionIcon}>💊</Text>
                      <Text style={styles.permissionLabel}>View Medications</Text>
                    </View>
                    <Switch
                      value={member.permissions.includes('view_medications')}
                      onValueChange={() => togglePermission(member.id, 'view_medications')}
                      trackColor={{ true: Colors.success, false: Colors.border }}
                    />
                  </View>

                  <View style={styles.permissionItem}>
                    <View style={styles.permissionInfo}>
                      <Text style={styles.permissionIcon}>🚨</Text>
                      <Text style={styles.permissionLabel}>Emergency Access</Text>
                    </View>
                    <Switch
                      value={member.permissions.includes('emergency_access')}
                      onValueChange={() => togglePermission(member.id, 'emergency_access')}
                      trackColor={{ true: Colors.success, false: Colors.border }}
                    />
                  </View>

                  <View style={styles.permissionItem}>
                    <View style={styles.permissionInfo}>
                      <Text style={styles.permissionIcon}>🔔</Text>
                      <Text style={styles.permissionLabel}>Receive Health Alerts</Text>
                    </View>
                    <Switch
                      value={member.permissions.includes('receive_alerts')}
                      onValueChange={() => togglePermission(member.id, 'receive_alerts')}
                      trackColor={{ true: Colors.success, false: Colors.border }}
                    />
                  </View>
                </View>

                <View style={styles.memberActions}>
                  <Button
                    title="Remove Access"
                    variant="ghost"
                    size="small"
                    onPress={() => {/* TODO: Remove member */}}
                    textStyle={{ color: Colors.critical }}
                  />
                </View>
              </Card>
            ))
          )}
        </View>

        {/* Link via QR */}
        <View style={styles.section}>
          <Card style={styles.qrCard}>
            <Text style={styles.qrTitle}>Link New Member via QR</Text>
            <Text style={styles.qrDesc}>
              Ask your family member to scan this QR code to connect with your health data.
            </Text>
            <View style={styles.qrPlaceholder}>
              <Text style={styles.qrPlaceholderText}>📱</Text>
            </View>
            <Button
              title="Generate QR Code"
              fullWidth
              onPress={() => {/* TODO: Generate QR */}}
            />
          </Card>
        </View>

        {/* Privacy Notice */}
        <View style={styles.section}>
          <View style={styles.privacyNotice}>
            <Text style={styles.privacyIcon}>🔒</Text>
            <Text style={styles.privacyText}>
              All family access is encrypted and logged. You can revoke access at any time.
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
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  infoBanner: {
    flexDirection: 'row',
    backgroundColor: Colors.primaryLight,
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  infoDesc: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.9)',
    marginTop: Spacing.xs,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  addIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
  },
  addText: {
    ...Typography.bodyLarge,
    color: Colors.primary,
    fontWeight: '600',
  },
  memberCard: {
    marginBottom: Spacing.md,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  memberAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    ...Typography.h3,
    color: Colors.textInverse,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  memberRelation: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  memberSince: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  accessBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  accessBadgeText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  permissionsList: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: Spacing.md,
  },
  permissionsTitle: {
    ...Typography.label,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  permissionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  permissionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  permissionIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  permissionLabel: {
    ...Typography.body,
    color: Colors.text,
  },
  memberActions: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    marginTop: Spacing.md,
    paddingTop: Spacing.md,
    alignItems: 'center',
  },
  qrCard: {
    alignItems: 'center',
  },
  qrTitle: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  qrDesc: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  qrPlaceholder: {
    width: 150,
    height: 150,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  qrPlaceholderText: {
    fontSize: 48,
  },
  privacyNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  privacyIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  privacyText: {
    ...Typography.caption,
    color: Colors.textMuted,
    flex: 1,
    lineHeight: 18,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
