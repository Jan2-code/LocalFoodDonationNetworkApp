import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { pickups as initialPickups } from '../data/mockData';

export default function PickupScheduleScreen({ navigation }) {
  const [pickups, setPickups] = useState(initialPickups);

  const markPicked = (id) => {
    setPickups((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: 'Completed' } : p)),
    );
  };

  const renderItem = ({ item }) => {
    const isCompleted = item.status === 'Completed';
    return (
      <View style={styles.card}>
        <View style={styles.cardTopRow}>
          <Text style={styles.donor}>Donor: {item.donor}</Text>
          <View
            style={[
              styles.badge,
              isCompleted ? styles.completedBadge : styles.pendingBadge,
            ]}
          >
            <Text style={styles.badgeText}>{item.status}</Text>
          </View>
        </View>
        <View style={styles.row}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={styles.location}> {item.location}</Text>
        </View>
        <Text style={styles.food}>Food: {item.food}</Text>
        <Text style={styles.expiry}>Expiry: {item.expiry}</Text>

        {!isCompleted && (
          <TouchableOpacity
            style={styles.markBtn}
            onPress={() => markPicked(item.id)}
          >
            <Text style={styles.markBtnText}>Mark Picked</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scheduled Pickups</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={pickups}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 15 }}
      />
    </SafeAreaView>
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
  card: {
    backgroundColor: colors.card,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  donor: {
    fontWeight: 'bold',
    fontSize: 14,
    color: colors.text,
  },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  location: { color: colors.textMuted, fontSize: 13 },
  food: { color: colors.text, marginVertical: 2, fontSize: 13 },
  expiry: { color: colors.danger, fontSize: 13, fontWeight: '600' },
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  pendingBadge: { backgroundColor: colors.warning },
  completedBadge: { backgroundColor: colors.success },
  badgeText: {
    color: colors.card,
    fontSize: 11,
    fontWeight: 'bold',
  },
  markBtn: {
    backgroundColor: colors.accent,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 10,
  },
  markBtnText: { color: colors.card, fontWeight: 'bold' },
});
