/**
 * Reports Screen
 * Lab reports, scans, and AI analysis results
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { ScreenHeader, Card, Button, EmptyState } from '@presentation/components/common';
import { mockReports } from '@data/mock';

type FilterType = 'all' | 'blood' | 'scan' | 'urine';

export const ReportsScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { key: FilterType; label: string; icon: string }[] = [
    { key: 'all', label: 'All', icon: '📋' },
    { key: 'blood', label: 'Blood', icon: '🩸' },
    { key: 'scan', label: 'Scans', icon: '📷' },
    { key: 'urine', label: 'Urine', icon: '🧪' },
  ];

  const filteredReports = mockReports.filter(report => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'blood') return report.type.includes('Blood');
    if (activeFilter === 'scan') return report.type === 'Scan';
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return Colors.success;
      case 'high':
      case 'low':
        return Colors.warning;
      default:
        return Colors.textMuted;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="Health Reports"
        onBack={() => navigation.goBack()}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Summary Stats */}
        <View style={styles.section}>
          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: Colors.primaryLight }]}>
              <Text style={styles.statNumber}>{mockReports.length}</Text>
              <Text style={styles.statLabel}>Total Reports</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: Colors.warningLight }]}>
              <Text style={styles.statNumber}>{mockReports.filter(r => r.hasAbnormal).length}</Text>
              <Text style={styles.statLabel}>Need Attention</Text>
            </View>
          </View>
        </View>

        {/* Filters */}
        <View style={styles.section}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.filtersRow}>
              {filters.map(filter => (
                <TouchableOpacity
                  key={filter.key}
                  style={[
                    styles.filterChip,
                    activeFilter === filter.key && styles.filterChipActive,
                  ]}
                  onPress={() => setActiveFilter(filter.key)}
                >
                  <Text style={styles.filterIcon}>{filter.icon}</Text>
                  <Text style={[
                    styles.filterLabel,
                    activeFilter === filter.key && styles.filterLabelActive,
                  ]}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Reports List */}
        <View style={styles.section}>
          {filteredReports.length === 0 ? (
            <EmptyState
              icon="📋"
              title="No Reports Found"
              description="Upload your first health report"
              actionLabel="Upload Report"
              onAction={() => {}}
            />
          ) : (
            filteredReports.map(report => (
              <Card key={report.id} style={styles.reportCard}>
                <View style={styles.reportHeader}>
                  <View style={styles.reportIconContainer}>
                    <Text style={styles.reportIcon}>
                      {report.type.includes('Blood') ? '🩸' : 
                       report.type === 'Scan' ? '📷' : '🔬'}
                    </Text>
                  </View>
                  <View style={styles.reportInfo}>
                    <Text style={styles.reportName}>{report.name}</Text>
                    <Text style={styles.reportDate}>
                      {new Date(report.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </Text>
                    <Text style={styles.reportLab}>{report.lab}</Text>
                  </View>
                  {report.hasAbnormal && (
                    <View style={styles.abnormalBadge}>
                      <Text style={styles.abnormalText}>
                        ⚠️ {report.abnormalCount}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Results Preview */}
                <View style={styles.resultsPreview}>
                  {report.results.slice(0, 3).map((result, index) => (
                    <View key={index} style={styles.resultItem}>
                      <View style={styles.resultInfo}>
                        <Text style={styles.resultTest}>{result.test}</Text>
                        {result.normalRange && (
                          <Text style={styles.resultRange}>
                            Normal: {result.normalRange}
                          </Text>
                        )}
                      </View>
                      <View style={styles.resultValueContainer}>
                        <Text style={[
                          styles.resultValue,
                          { color: getStatusColor(result.status) }
                        ]}>
                          {result.value} {result.unit}
                        </Text>
                        <View style={[
                          styles.statusDot,
                          { backgroundColor: getStatusColor(result.status) }
                        ]} />
                      </View>
                    </View>
                  ))}
                </View>

                {/* Actions */}
                <View style={styles.reportActions}>
                  <Button 
                    title="View Full Report" 
                    variant="outline" 
                    size="small"
                    onPress={() => {}}
                  />
                  <Button 
                    title="Share" 
                    variant="ghost" 
                    size="small"
                    onPress={() => {}}
                  />
                </View>
              </Card>
            ))
          )}
        </View>

        {/* Upload Button */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.uploadButton}>
            <Text style={styles.uploadIcon}>📤</Text>
            <View style={styles.uploadInfo}>
              <Text style={styles.uploadTitle}>Upload New Report</Text>
              <Text style={styles.uploadDesc}>
                Scan or upload PDF, image files
              </Text>
            </View>
          </TouchableOpacity>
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
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
  },
  statNumber: {
    ...Typography.h2,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  statLabel: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.9)',
    marginTop: 4,
  },
  filtersRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  filterIcon: {
    fontSize: 16,
    marginRight: Spacing.xs,
  },
  filterLabel: {
    ...Typography.label,
    color: Colors.text,
  },
  filterLabelActive: {
    color: Colors.textInverse,
  },
  reportCard: {
    marginBottom: Spacing.md,
  },
  reportHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  reportIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceAlt,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  reportIcon: {
    fontSize: 24,
  },
  reportInfo: {
    flex: 1,
  },
  reportName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
  },
  reportDate: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  reportLab: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  abnormalBadge: {
    backgroundColor: Colors.warningLight,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  abnormalText: {
    ...Typography.caption,
    color: Colors.warning,
    fontWeight: '600',
  },
  resultsPreview: {
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    paddingTop: Spacing.md,
    marginBottom: Spacing.md,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.xs,
  },
  resultInfo: {
    flex: 1,
  },
  resultTest: {
    ...Typography.body,
    color: Colors.text,
  },
  resultRange: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  resultValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultValue: {
    ...Typography.body,
    fontWeight: '600',
    marginRight: Spacing.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  reportActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.primary,
    borderStyle: 'dashed',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  uploadIcon: {
    fontSize: 32,
    marginRight: Spacing.md,
  },
  uploadInfo: {
    flex: 1,
  },
  uploadTitle: {
    ...Typography.bodyLarge,
    color: Colors.primary,
    fontWeight: '600',
  },
  uploadDesc: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
