/**
 * Timeline Screen
 * Health journey chronological view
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
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';
import { ScreenHeader, TimelineItem, EmptyState, Card } from '@presentation/components/common';
import { mockTimelineEvents } from '@data/mock';

type FilterType = 'all' | 'prescription' | 'lab_report' | 'appointment' | 'surgery';

export const TimelineScreen: React.FC = () => {
  const navigation = useNavigation();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filters: { key: FilterType; label: string; icon: string }[] = [
    { key: 'all', label: 'All', icon: '🗓️' },
    { key: 'prescription', label: 'Prescriptions', icon: '💊' },
    { key: 'lab_report', label: 'Lab Reports', icon: '🔬' },
    { key: 'appointment', label: 'Appointments', icon: '👨‍⚕️' },
    { key: 'surgery', label: 'Surgeries', icon: '🏥' },
  ];

  const filteredEvents = mockTimelineEvents.filter(event => {
    if (activeFilter === 'all') return true;
    return event.type === activeFilter;
  });

  // Group events by year
  const groupedEvents = filteredEvents.reduce((groups, event) => {
    const year = new Date(event.date).getFullYear().toString();
    if (!groups[year]) {
      groups[year] = [];
    }
    groups[year].push(event);
    return groups;
  }, {} as Record<string, typeof filteredEvents>);

  const sortedYears = Object.keys(groupedEvents).sort((a, b) => Number(b) - Number(a));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Health Timeline" />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Stats Summary */}
        <View style={styles.section}>
          <Card style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryIcon}>📋</Text>
                <Text style={styles.summaryNumber}>{mockTimelineEvents.length}</Text>
                <Text style={styles.summaryLabel}>Total Events</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryIcon}>💊</Text>
                <Text style={styles.summaryNumber}>
                  {mockTimelineEvents.filter(e => e.type === 'prescription').length}
                </Text>
                <Text style={styles.summaryLabel}>Prescriptions</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryIcon}>🔬</Text>
                <Text style={styles.summaryNumber}>
                  {mockTimelineEvents.filter(e => e.type === 'lab_report').length}
                </Text>
                <Text style={styles.summaryLabel}>Lab Reports</Text>
              </View>
            </View>
          </Card>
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

        {/* Timeline */}
        <View style={styles.section}>
          {filteredEvents.length === 0 ? (
            <EmptyState
              icon="📅"
              title="No Events Found"
              description="Your health timeline will appear here"
            />
          ) : (
            sortedYears.map(year => (
              <View key={year} style={styles.yearSection}>
                <View style={styles.yearHeader}>
                  <Text style={styles.yearText}>{year}</Text>
                </View>
                <View style={styles.timelineContainer}>
                  {groupedEvents[year].map((event, index) => (
                    <TimelineItem
                      key={event.id}
                      icon={event.icon}
                      title={event.title}
                      description={event.description}
                      date={new Date(event.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                      })}
                      severity={event.severity as any}
                      isLast={index === groupedEvents[year].length - 1}
                    />
                  ))}
                </View>
              </View>
            ))
          )}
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
  summaryCard: {
    backgroundColor: Colors.primary,
  },
  summaryRow: {
    flexDirection: 'row',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryIcon: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  summaryNumber: {
    ...Typography.h3,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  summaryLabel: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.8)',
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
    fontSize: 14,
    marginRight: Spacing.xs,
  },
  filterLabel: {
    ...Typography.label,
    color: Colors.text,
    fontSize: 12,
  },
  filterLabelActive: {
    color: Colors.textInverse,
  },
  yearSection: {
    marginBottom: Spacing.xl,
  },
  yearHeader: {
    marginBottom: Spacing.md,
  },
  yearText: {
    ...Typography.h3,
    color: Colors.text,
    fontWeight: '700',
  },
  timelineContainer: {
    paddingLeft: Spacing.sm,
  },
  bottomPadding: {
    height: Spacing.xxl,
  },
});
