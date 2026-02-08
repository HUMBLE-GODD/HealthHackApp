// QR Screens
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';
import { ScreenHeader, Button, Card } from '@presentation/components/common';

export const QRGenerateScreen: React.FC = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Generate QR" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <Card variant="outlined" style={styles.qrCard}>
          <View style={styles.qrPlaceholder}>
            <Text style={styles.qrText}>QR Code</Text>
          </View>
          <Text style={styles.hint}>Show this to your doctor for instant access</Text>
        </Card>
        <Text style={styles.expiry}>Expires in: 5:00</Text>
        <Button title="Regenerate" onPress={() => {}} variant="outline" fullWidth />
      </View>
    </SafeAreaView>
  );
};

export const QRScanScreen: React.FC = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Scan Patient QR" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <View style={styles.scanArea}>
          <Text style={styles.scanText}>Point camera at QR code</Text>
        </View>
        <Text style={styles.hint}>Scanning will grant temporary access to patient data</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, padding: Spacing.lg, alignItems: 'center', justifyContent: 'center' },
  qrCard: { alignItems: 'center', padding: Spacing.xl, marginBottom: Spacing.lg },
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
  qrText: { ...Typography.h3, color: Colors.textMuted },
  hint: { ...Typography.caption, color: Colors.textSecondary, textAlign: 'center' },
  expiry: { ...Typography.bodyLarge, color: Colors.primary, marginBottom: Spacing.lg },
  scanArea: {
    width: 280,
    height: 280,
    borderWidth: 3,
    borderColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  scanText: { ...Typography.body, color: Colors.textSecondary },
});
