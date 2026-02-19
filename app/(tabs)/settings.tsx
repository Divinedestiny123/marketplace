import { View, Text, StyleSheet, Pressable, ScrollView, Platform, Switch, Alert } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/context/NotificationsContext';
import * as Haptics from 'expo-haptics';

function SettingsRow({ icon, iconPack, label, onPress, trailing, colors, danger }: { icon: string; iconPack?: string; label: string; onPress?: () => void; trailing?: React.ReactNode; colors: any; danger?: boolean }) {
  const IconComponent = iconPack === 'feather' ? Feather : iconPack === 'mci' ? MaterialCommunityIcons : Ionicons;
  return (
    <Pressable
      style={({ pressed }) => [styles.settingsRow, { borderBottomColor: colors.borderLight, opacity: pressed ? 0.85 : 1 }]}
      onPress={onPress}
      disabled={!onPress && !trailing}
    >
      <View style={[styles.settingsIconWrap, { backgroundColor: danger ? colors.dangerLight : colors.primaryLight }]}>
        <IconComponent name={icon as any} size={18} color={danger ? colors.danger : colors.primary} />
      </View>
      <Text style={[styles.settingsLabel, { color: danger ? colors.danger : colors.text }]}>{label}</Text>
      {trailing || (onPress && <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />)}
    </Pressable>
  );
}

export default function SettingsScreen() {
  const { colors, isDark, themeMode, setThemeMode } = useTheme();
  const { user, isLoggedIn, logout, toggleSellerMode } = useAuth();
  const { unreadCount } = useNotifications();
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: () => { logout(); router.replace('/'); } },
    ]);
  };

  const handleThemeCycle = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (themeMode === 'system') setThemeMode('light');
    else if (themeMode === 'light') setThemeMode('dark');
    else setThemeMode('system');
  };

  const themeLabel = themeMode === 'system' ? 'System' : themeMode === 'light' ? 'Light' : 'Dark';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        <Pressable onPress={() => router.push('/notifications')} style={styles.bellWrap}>
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
          {unreadCount > 0 && (
            <View style={[styles.bellBadge, { backgroundColor: colors.danger }]}>
              <Text style={styles.bellBadgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
            </View>
          )}
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {isLoggedIn && user ? (
          <View style={styles.profileSection}>
            {user.avatar ? (
              <Image source={{ uri: user.avatar }} style={styles.profileAvatarImg} contentFit="cover" />
            ) : (
              <View style={[styles.profileAvatar, { backgroundColor: colors.primaryLight }]}>
                <Ionicons name="person" size={36} color={colors.primary} />
              </View>
            )}
            <Text style={[styles.profileName, { color: colors.text }]}>{user.fullName}</Text>
            <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>{user.email}</Text>
            <Pressable
              style={[styles.editProfileBtn, { borderColor: colors.border }]}
              onPress={() => router.push('/edit-profile')}
            >
              <Text style={[styles.editProfileText, { color: colors.text }]}>Edit Profile</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.profileSection}>
            <View style={[styles.profileAvatar, { backgroundColor: colors.primaryLight }]}>
              <Ionicons name="person-outline" size={36} color={colors.primary} />
            </View>
            <Text style={[styles.profileName, { color: colors.text }]}>Guest</Text>
            <Pressable
              style={[styles.editProfileBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push('/login')}
            >
              <Text style={[styles.editProfileText, { color: '#FFF' }]}>Sign In</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Appearance</Text>
          <SettingsRow
            icon="moon-outline"
            label="Theme"
            colors={colors}
            trailing={
              <Pressable onPress={handleThemeCycle} style={[styles.themeChip, { backgroundColor: colors.inputBackground, borderColor: colors.border }]}>
                <Ionicons name={themeMode === 'dark' ? 'moon' : themeMode === 'light' ? 'sunny' : 'phone-portrait-outline'} size={14} color={colors.text} />
                <Text style={[styles.themeText, { color: colors.text }]}>{themeLabel}</Text>
              </Pressable>
            }
          />
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Preferences</Text>
          <SettingsRow icon="location-outline" label="Location Services" colors={colors} onPress={() => router.push('/location-services')} />
          <SettingsRow icon="notifications-outline" label="Notification Settings" colors={colors} onPress={() => router.push('/notifications')} />
          <SettingsRow icon="lock-closed-outline" label="Privacy & Security" colors={colors} onPress={() => router.push('/privacy-security')} />
          <SettingsRow icon="card-outline" label="Payment Methods" colors={colors} onPress={() => router.push('/payment-methods')} />
          <SettingsRow icon="heart-outline" label="My Favorites" colors={colors} onPress={() => router.push('/favorites')} />
        </View>

        {isLoggedIn && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Marketplace</Text>
            <SettingsRow
              icon="storefront-outline"
              label={user?.isSeller ? 'Switch to Buyer Mode' : 'Switch to Seller Mode'}
              colors={colors}
              trailing={
                <View style={styles.sellerToggle}>
                  <Text style={[styles.sellerToggleLabel, { color: colors.textTertiary }]}>{user?.isSeller ? 'Seller' : 'Buyer'}</Text>
                  <Switch
                    value={!!user?.isSeller}
                    onValueChange={() => { toggleSellerMode(); if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
                    trackColor={{ false: colors.border, true: colors.primary }}
                    thumbColor="#FFF"
                  />
                </View>
              }
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Support</Text>
          <SettingsRow icon="help-circle-outline" label="Help Center" colors={colors} onPress={() => router.push('/help-center')} />
          <SettingsRow icon="document-text-outline" label="Terms of Service" colors={colors} onPress={() => router.push('/terms-of-service')} />
          <SettingsRow icon="shield-checkmark-outline" label="Privacy Policy" colors={colors} onPress={() => router.push('/privacy-policy')} />
        </View>

        {isLoggedIn && (
          <View style={styles.section}>
            <SettingsRow icon="log-out-outline" label="Sign Out" colors={colors} onPress={handleLogout} danger />
          </View>
        )}

        <Text style={[styles.version, { color: colors.textTertiary }]}>Version 1.0.0</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8 },
  headerTitle: { fontSize: 26, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
  bellWrap: { position: 'relative', width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  bellBadge: { position: 'absolute', top: 4, right: 4, minWidth: 16, height: 16, borderRadius: 8, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  bellBadgeText: { fontSize: 9, fontFamily: 'Inter_700Bold', color: '#FFF' },
  profileSection: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 16 },
  profileAvatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  profileAvatarImg: { width: 80, height: 80, borderRadius: 40, marginBottom: 12 },
  profileName: { fontSize: 20, fontFamily: 'Inter_700Bold', marginBottom: 4 },
  profileEmail: { fontSize: 13, fontFamily: 'Inter_400Regular', marginBottom: 14 },
  editProfileBtn: { paddingHorizontal: 24, paddingVertical: 10, borderRadius: 10, borderWidth: 1 },
  editProfileText: { fontSize: 14, fontFamily: 'Inter_500Medium' },
  section: { paddingHorizontal: 16, marginBottom: 8 },
  sectionTitle: { fontSize: 12, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 8, marginTop: 12 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 0.5, gap: 12 },
  settingsIconWrap: { width: 34, height: 34, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  settingsLabel: { flex: 1, fontSize: 15, fontFamily: 'Inter_500Medium' },
  themeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, borderWidth: 1 },
  themeText: { fontSize: 12, fontFamily: 'Inter_500Medium' },
  sellerToggle: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sellerToggleLabel: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  version: { textAlign: 'center', fontSize: 12, fontFamily: 'Inter_400Regular', paddingVertical: 20 },
});
