import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

export default function MapViewScreen({ navigation }) {
  const [location, setLocation] = useState('');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Map View</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.searchRow}>
        <Ionicons name="search" size={18} color={colors.textLight} />
        <TextInput
          placeholder="Search Location"
          style={styles.searchInput}
          value={location}
          onChangeText={setLocation}
        />
      </View>

      <View style={styles.mapPlaceholder}>
        <Ionicons name="map" size={80} color={colors.border} />
        <Text style={styles.mapText}>Map View</Text>

        <View style={[styles.pin, { top: '30%', left: '25%' }]}>
          <Ionicons name="location" size={28} color={colors.primary} />
        </View>
        <View style={[styles.pin, { top: '50%', left: '60%' }]}>
          <Ionicons name="location" size={28} color={colors.primary} />
        </View>
        <View style={[styles.pin, { top: '65%', left: '40%' }]}>
          <Ionicons name="location" size={28} color={colors.accent} />
        </View>
      </View>

      <TouchableOpacity style={styles.viewBtn}>
        <Text style={styles.viewBtnText}>View Pickups Nearby</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.card },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    margin: 15,
    paddingHorizontal: 12,
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#E8EEF4',
    margin: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  mapText: {
    color: colors.textMuted,
    marginTop: 10,
    fontSize: 14,
  },
  pin: {
    position: 'absolute',
  },
  viewBtn: {
    backgroundColor: colors.text,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    margin: 15,
  },
  viewBtnText: {
    color: colors.card,
    fontWeight: 'bold',
    fontSize: 15,
  },
});
