/**
 * Emergency Screen
 * Full emergency mode with one-tap access
 * Must work OFFLINE with cached data
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, Share, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@data/store';
import { deactivateEmergencyMode } from '@data/store/slices/emergencySlice';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';
import { Button, ScreenHeader, Card } from '@presentation/components/common';
import { EmergencyCard } from '@presentation/components/emergency';

export const EmergencyScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const emergencyData = useSelector((state: RootState) => state.emergency.data);

  const handleExit = () => {
    dispatch(deactivateEmergencyMode());
    navigation.goBack();
  };

  const handleCall = (phone: string) => {
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`);
  };

  const handleShare = async () => {
    if (!emergencyData) return;

    const message = `
EMERGENCY MEDICAL INFORMATION

Patient: ${emergencyData.patientName}
Age: ${emergencyData.age} years
Blood Group: ${emergencyData.bloodGroup}

ALLERGIES: ${emergencyData.allergies.join(', ') || 'None known'}

CURRENT MEDICATIONS:
${emergencyData.currentMedications.map(m => `- ${m.name} (${m.dosage})`).join('\n')}

CONDITIONS: ${emergencyData.chronicConditions.join(', ')}

EMERGENCY CONTACT: ${emergencyData.emergencyContacts[0]?.name} - ${emergencyData.emergencyContacts[0]?.phone}
    `.trim();

    try {
      await Share.share({ message });
    } catch (error) {
      console.error('Share failed:', error);
    }
  };

  if (!emergencyData) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No emergency data available</Text>
          <Button title="Go Back" onPress={handleExit} variant="outline" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="EMERGENCY MODE"
        variant="emergency"
        rightAction={
          <Button
            title="Exit"
            onPress={handleExit}
            variant="ghost"
            textStyle={{ color: Colors.textInverse }}
          />
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Emergency Card */}
        <View style={styles.section}>
          <EmergencyCard data={emergencyData} />
        </View>

        {/* Quick Call Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Emergency Contacts</Text>
          {emergencyData.emergencyContacts.map((contact) => (
            <Card key={contact.id} style={styles.contactCard}>
              <View style={styles.contactInfo}>
                <Text style={styles.contactName}>{contact.name}</Text>
                <Text style={styles.contactRelation}>{contact.relationship}</Text>
              </View>
              <Button
                title="Call"
                onPress={() => handleCall(contact.phone)}
                variant="danger"
                size="small"
              />
            </Card>
          ))}

          {/* National Emergency */}
          <Card style={[styles.contactCard, styles.nationalEmergency]}>
            <View style={styles.contactInfo}>
              <Text style={styles.contactName}>Emergency Services</Text>
              <Text style={styles.contactRelation}>National Helpline</Text>
            </View>
            <Button
              title="112"
              onPress={() => handleCall('112')}
              variant="danger"
            />
          </Card>
        </View>

        {/* Share Options */}
        <View style={styles.section}>
          <Button
            title="Share Emergency Info"
            onPress={handleShare}
            fullWidth
            size="large"
          />
        </View>

        {/* QR Code placeholder */}
        <View style={styles.section}>
          <Card variant="outlined" style={styles.qrCard}>
            <Text style={styles.qrTitle}>Emergency QR Code</Text>
            <View style={styles.qrPlaceholder}>
              <Text style={styles.qrPlaceholderText}>QR</Text>
            </View>
            <Text style={styles.qrHint}>
              Scan to access emergency information
            </Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.emergencyBackground,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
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
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  noDataText: {
    ...Typography.bodyLarge,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  nationalEmergency: {
    backgroundColor: Colors.critical,
    marginTop: Spacing.md,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  contactRelation: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  qrCard: {
    alignItems: 'center',
    padding: Spacing.xl,
  },
  qrTitle: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  qrPlaceholder: {
    width: 200,
    height: 200,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    marginBottom: Spacing.md,
  },
  qrPlaceholderText: {
    ...Typography.h1,
    color: Colors.textMuted,
  },
  qrHint: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
