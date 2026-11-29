import { Feather, Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCurrentUser } from '../lib/dompet';
import { supabase } from '../lib/supabase';

function ProfileMenuItem({ icon, title, onPress, isDestructive }) {
  return (
    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={onPress}>
      <View style={styles.menuLeft}>
        <View
          style={[
            styles.menuIconContainer,
            isDestructive && styles.menuIconContainerDestructive,
          ]}
        >
          <Feather name={icon} size={20} color={isDestructive ? '#EF4444' : '#1F41BB'} />
        </View>
        <Text style={[styles.menuText, isDestructive && styles.menuTextDestructive]}>{title}</Text>
      </View>
      <Feather name="chevron-right" size={20} color={isDestructive ? '#FCA5A5' : '#94A3B8'} />
    </TouchableOpacity>
  );
}

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState(null);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  const email = user?.email || '-';
  const profile = [
    { label: 'Nama', value: user?.user_metadata?.name || 'Amelia Rahman' },
    { label: 'Jurusan', value: 'Manajemen Informatika (MI-24)' },
    { label: 'NIM', value: '240444020002' },
  ];

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Apakah Anda yakin ingin keluar?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Keluar',
        style: 'destructive',
        onPress: async () => {
          await supabase.auth.signOut();
          navigation.replace('Welcome');
        },
      },
    ]);
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor="#1F41BB" />

      <View style={[styles.headerArea, { paddingTop: Math.max(insets.top, 16) }]}>
        <View style={styles.navBar}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.navButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <Text style={styles.labelSub}>Email</Text>
            <Text style={styles.userEmail} numberOfLines={2}>
              {email}
            </Text>
          </View>

          <View style={styles.userIconWrapper}>
            <Image source={require('../assets/profile.jpg')} style={styles.profileImage} />
          </View>
        </View>
      </View>

      <View style={styles.bottomSheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.bottomSheetContent,
            { paddingBottom: Math.max(insets.bottom + 20, 36) },
          ]}
        >
          <View style={styles.detailCard}>
            {profile.map(({ label, value }) => (
              <View key={label} style={styles.detailRow}>
                <Text style={styles.detailLabel}>{label}</Text>
                <Text style={styles.detailValue}>{value}</Text>
              </View>
            ))}
          </View>

          <ProfileMenuItem
            icon="info"
            title="About Us"
            onPress={() => Alert.alert('About Us', 'Aplikasi dompet Amelia Rahman.')}
          />
          <ProfileMenuItem
            icon="file-text"
            title="Syarat dan Ketentuan"
            onPress={() => Alert.alert('Syarat dan Ketentuan', 'Gunakan aplikasi ini untuk mencatat dompet dan saldo pribadi.')}
          />
          <ProfileMenuItem
            icon="shield"
            title="Kebijakan Privasi"
            onPress={() => Alert.alert('Kebijakan Privasi', 'Data dompet disimpan di Supabase sesuai akun yang login.')}
          />
          <ProfileMenuItem icon="log-out" title="Sign Out" isDestructive onPress={handleSignOut} />
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#1F41BB',
  },
  headerArea: {
    backgroundColor: '#1F41BB',
    paddingHorizontal: 20,
  },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  navButton: {
    padding: 4,
  },
  profileCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    marginTop: 14,
    marginBottom: 26,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 8,
  },
  profileInfo: {
    flex: 1,
    paddingRight: 16,
  },
  labelSub: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  userIconWrapper: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileImage: {
    width: 72,
    height: 72,
  },
  bottomSheetContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  bottomSheetContent: {
    gap: 16,
  },
  detailCard: {
    backgroundColor: '#F8FAFF',
    borderRadius: 18,
    padding: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  detailLabel: {
    fontSize: 13,
    color: '#94A3B8',
    fontWeight: '600',
  },
  detailValue: {
    flex: 1,
    textAlign: 'right',
    fontSize: 14,
    color: '#0F172A',
    fontWeight: '700',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  menuIconContainer: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIconContainerDestructive: {
    backgroundColor: '#FEE2E2',
  },
  menuText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },
  menuTextDestructive: {
    color: '#EF4444',
  },
});
