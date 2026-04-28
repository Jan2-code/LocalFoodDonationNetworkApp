import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { stats } from '../data/mockData';

export default function CSRAnalyticsScreen({ navigation }) {
  const max = Math.max(...stats.monthly.map((m) => m.value));

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>CSR Dashboard</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ padding: 15 }}>
        <View style={styles.statsRow}>
          <View style={[styles.statCard, { backgroundColor: '#E3F2FD' }]}>
            <Text style={styles.statLabel}>Total Donated</Text>
            <Text style={styles.statValue}>{stats.totalDonated}</Text>
            <Text style={styles.statUnit}>Meals</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#FFF4E0' }]}>
            <Text style={styles.statLabel}>Pickups Completed</Text>
            <Text style={styles.statValue}>{stats.pickupsCompleted}</Text>
            <Text style={styles.statUnit}>Total</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Monthly Report</Text>

        <View style={styles.chartCard}>
          <View style={styles.chart}>
            {stats.monthly.map((m) => (
              <View key={m.month} style={styles.barWrap}>
                <View
                  style={[
                    styles.bar,
                    { height: (m.value / max) * 140 },
                  ]}
                />
                <Text style={styles.barLabel}>{m.month}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Distribution</Text>

        <View style={styles.chartCard}>
          <View style={styles.legendRow}>
            <Legend color={colors.primary} label="Pizza" pct={35} />
            <Legend color={colors.accent} label="Bread" pct={25} />
            <Legend color={colors.warning} label="Fruits" pct={20} />
            <Legend color={colors.info} label="Other" pct={20} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Legend({ color, label, pct }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendLabel}>
        {label} {pct}%
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: colors.card,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    marginHorizontal: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginTop: 4,
  },
  statUnit: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
    marginTop: 8,
  },
  chartCard: {
    backgroundColor: colors.card,
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 170,
  },
  barWrap: {
    alignItems: 'center',
    flex: 1,
  },
  bar: {
    width: 22,
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  barLabel: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 6,
  },
  legendRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
    marginBottom: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendLabel: {
    fontSize: 13,
    color: colors.text,
  },
});
