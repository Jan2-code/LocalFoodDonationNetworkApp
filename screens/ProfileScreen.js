import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
const logo = require('../assets/logo.png');
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
  const { user } = useAuth();
  const username = user.email?.split('@')[0] || 'User';
  const handleLogout = () => navigation.replace('Auth');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Orange header banner */}
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Avatar card */}
        <View style={styles.avatarCard}>
          <View style={styles.avatarCircle}>
            <Image source={logo} style={styles.avatarLogo} resizeMode="contain" />
          </View>
          <Text style={styles.username}>{username}</Text>
          <Text style={styles.email}>{user.email || '—'}</Text>
          <TouchableOpacity style={styles.editBtn}>
            <Ionicons name="pencil-outline" size={14} color={colors.primary} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatBox label="Donations" value="12" />
          <View style={styles.statDivider} />
          <StatBox label="Pickups" value="8" />
          <View style={styles.statDivider} />
          <StatBox label="Impact" value="320+" />
        </View>

        {/* Menu items */}
        <View style={styles.menu}>
          <Row
            icon="time-outline"
            label="Donation History"
            onPress={() => navigation.navigate('CSRAnalytics')}
          />
          <Row
            icon="bar-chart-outline"
            label="CSR Analytics"
            onPress={() => navigation.navigate('CSRAnalytics')}
          />
          <Row icon="card-outline" label="Subscription" tag="Active" />
          <Row icon="notifications-outline" label="Notifications" />
          <Row icon="settings-outline" label="Preferences" />
          <Row icon="help-circle-outline" label="Help & Support" />
        </View>

        <TouchableOpacity style={styles.logout} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={18} color={colors.card} style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

function StatBox({ label, value }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Row({ icon, label, tag, onPress }) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={20} color={colors.primary} />
      </View>
      <Text style={styles.rowLabel}>{label}</Text>
      {tag ? (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{tag}</Text>
        </View>
      ) : (
        <Ionicons name="chevron-forward" size={18} color={colors.textLight} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  banner: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  bannerTitle: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.card,
  },
  scroll: { padding: 16, paddingBottom: 40 },

  avatarCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    marginBottom: 14,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 8,
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
    borderWidth: 3,
    borderColor: colors.primary,
    overflow: 'hidden',
  },
  avatarLogo: {
    width: 80,
    height: 80,
  },
  username: {
    fontFamily: fonts.bold,
    fontSize: 20,
    color: colors.text,
    textTransform: 'capitalize',
  },
  email: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  editBtnText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.primary,
    marginLeft: 4,
  },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 14,
    elevation: 2,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statValue: { fontFamily: fonts.bold, fontSize: 20, color: colors.primary },
  statLabel: { fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: colors.border },

  menu: {
    backgroundColor: colors.card,
    borderRadius: 14,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rowLabel: {
    flex: 1,
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.text,
  },
  tag: {
    backgroundColor: colors.accent,
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  tagText: { color: colors.card, fontSize: 11, fontFamily: fonts.bold },

  logout: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  logoutText: {
    color: colors.card,
    fontFamily: fonts.bold,
    fontSize: 15,
  },
});
