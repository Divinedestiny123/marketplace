import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Platform, Switch } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function PrivacySecurityScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [profileVisible, setProfileVisible] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [showDistance, setShowDistance] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [biometric, setBiometric] = useState(false);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Privacy & Security</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>PRIVACY</Text>

        <View style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="eye-outline" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>Profile Visibility</Text>
            <Text style={[styles.settingDesc, { color: colors.textTertiary }]}>Other users can see your profile</Text>
          </View>
          <Switch value={profileVisible} onValueChange={setProfileVisible} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
        </View>

        <View style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="radio-button-on-outline" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>Show Online Status</Text>
            <Text style={[styles.settingDesc, { color: colors.textTertiary }]}>Let others see when you're active</Text>
          </View>
          <Switch value={showOnlineStatus} onValueChange={setShowOnlineStatus} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
        </View>

        <View style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="location-outline" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>Show Distance</Text>
            <Text style={[styles.settingDesc, { color: colors.textTertiary }]}>Display approximate distance on listings</Text>
          </View>
          <Switch value={showDistance} onValueChange={setShowDistance} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: 24 }]}>SECURITY</Text>

        <View style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="shield-checkmark-outline" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>Two-Factor Authentication</Text>
            <Text style={[styles.settingDesc, { color: colors.textTertiary }]}>Add an extra layer of security</Text>
          </View>
          <Switch value={twoFactor} onValueChange={setTwoFactor} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
        </View>

        <View style={[styles.settingRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="finger-print-outline" size={18} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.settingLabel, { color: colors.text }]}>Biometric Login</Text>
            <Text style={[styles.settingDesc, { color: colors.textTertiary }]}>Use fingerprint or face ID to sign in</Text>
          </View>
          <Switch value={biometric} onValueChange={setBiometric} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
        </View>

        <Pressable style={[styles.actionRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="key-outline" size={18} color={colors.primary} />
          </View>
          <Text style={[styles.settingLabel, { color: colors.text, flex: 1 }]}>Change Password</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </Pressable>

        <Pressable style={[styles.actionRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="log-in-outline" size={18} color={colors.primary} />
          </View>
          <Text style={[styles.settingLabel, { color: colors.text, flex: 1 }]}>Active Sessions</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </Pressable>

        <Text style={[styles.sectionTitle, { color: colors.textSecondary, marginTop: 24 }]}>DATA</Text>

        <Pressable style={[styles.actionRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="download-outline" size={18} color={colors.primary} />
          </View>
          <Text style={[styles.settingLabel, { color: colors.text, flex: 1 }]}>Download My Data</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </Pressable>

        <Pressable style={[styles.actionRow, { borderBottomColor: colors.borderLight }]}>
          <View style={[styles.settingIcon, { backgroundColor: colors.dangerLight }]}>
            <Ionicons name="trash-outline" size={18} color={colors.danger} />
          </View>
          <Text style={[styles.settingLabel, { color: colors.danger, flex: 1 }]}>Delete Account</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 17, fontFamily: 'Inter_600SemiBold', textAlign: 'center' },
  content: { paddingHorizontal: 16, paddingBottom: 40 },
  sectionTitle: { fontSize: 12, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, marginBottom: 8, marginTop: 8 },
  settingRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 0.5, gap: 12 },
  settingIcon: { width: 34, height: 34, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  settingLabel: { fontSize: 15, fontFamily: 'Inter_500Medium', marginBottom: 2 },
  settingDesc: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  actionRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 0.5, gap: 12 },
});
