import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useFoods } from '../context/FoodsContext';
const logo = require('../assets/logo.png');

export default function HomeScreen({ navigation }) {
  const { foods } = useFoods();
  const [query, setQuery] = useState('');

  const filtered = foods.filter((f) =>
    f.title.toLowerCase().includes(query.toLowerCase()),
  );

  const renderItem = ({ item }) => {
    const isUrgent = item.expiry.includes('hrs');
    return (
      <View style={styles.card}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.cardContent}>
          <Text style={styles.foodTitle}>{item.title}</Text>
          <Text style={styles.info}>Qty: {item.quantity}</Text>
          <View style={[styles.expiryBadge, { backgroundColor: isUrgent ? '#FFE5E5' : '#E8F5E9' }]}>
            <Text style={[styles.expiryText, { color: isUrgent ? colors.danger : colors.success }]}>
              • {item.expiry}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.pickupBtn}>
          <Text style={styles.pickupText}>Pickup</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Orange Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Image source={logo} style={styles.headerLogo} resizeMode="contain" />
          <View>
            <Text style={styles.headerTitle}>Local Food Donation Network</Text>
            <Text style={styles.headerSub}>Helping reduce food waste</Text>
          </View>
        </View>
        <Ionicons name="notifications-outline" size={22} color={colors.card} />
      </View>

      <View style={styles.body}>
        {/* Search */}
        <View style={styles.searchRow}>
          <Ionicons name="search" size={16} color={colors.textLight} style={{ marginRight: 6 }} />
          <TextInput
            placeholder="Search food..."
            placeholderTextColor={colors.textLight}
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {/* Filter / Location */}
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.pill, { backgroundColor: '#888' }]}>
            <Ionicons name="options-outline" size={13} color={colors.card} />
            <Text style={styles.pillText}>Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.pill, { backgroundColor: colors.primary }]}
            onPress={() => navigation.navigate('MapView')}
          >
            <Ionicons name="location-outline" size={13} color={colors.card} />
            <Text style={styles.pillText}>Location</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  headerLogo: { width: 36, height: 36, marginRight: 8 },
  headerTitle: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.card,
  },
  headerSub: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: 'rgba(255,255,255,0.85)',
  },
  body: { flex: 1, paddingHorizontal: 14, paddingTop: 12 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 13,
    fontFamily: fonts.regular,
    color: colors.text,
  },
  actionRow: { flexDirection: 'row', marginBottom: 12 },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginRight: 8,
  },
  pillText: {
    color: colors.card,
    fontFamily: fonts.semibold,
    fontSize: 12,
    marginLeft: 4,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 10,
    marginVertical: 6,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: colors.border,
  },
  cardContent: { flex: 1, marginLeft: 10 },
  foodTitle: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.text,
  },
  info: {
    fontFamily: fonts.regular,
    color: colors.textMuted,
    marginTop: 2,
    fontSize: 12,
  },
  expiryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    marginTop: 4,
  },
  expiryText: {
    fontSize: 11,
    fontFamily: fonts.semibold,
  },
  pickupBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  pickupText: {
    color: colors.card,
    fontFamily: fonts.bold,
    fontSize: 12,
  },
});
