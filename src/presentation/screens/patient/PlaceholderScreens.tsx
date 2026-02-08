// Placeholder screens for Patient Module
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing } from '@core/theme';
import { ScreenHeader } from '@presentation/components/common';
import { useNavigation } from '@react-navigation/native';

export const MedicineListScreen: React.FC = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Medicines" />
      <View style={styles.content}>
        <Text style={styles.title}>Medicine List</Text>
        <Text style={styles.subtitle}>Your current medications and compliance</Text>
      </View>
    </SafeAreaView>
  );
};

export const TimelineScreen: React.FC = () => (
  <SafeAreaView style={styles.container}>
    <ScreenHeader title="Timeline" />
    <View style={styles.content}>
      <Text style={styles.title}>Health Timeline</Text>
      <Text style={styles.subtitle}>Chronological view of your health events</Text>
    </View>
  </SafeAreaView>
);

export const ReportsScreen: React.FC = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader title="Reports" onBack={() => navigation.goBack()} />
      <View style={styles.content}>
        <Text style={styles.title}>Lab Reports</Text>
        <Text style={styles.subtitle}>View and analyze your medical reports</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: Spacing.lg },
  title: { ...Typography.h2, color: Colors.text, marginBottom: Spacing.sm },
  subtitle: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
});
