import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Alert, Platform, KeyboardAvoidingView, Switch } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import * as Haptics from 'expo-haptics';

export default function SignupScreen() {
  const { colors } = useTheme();
  const { signup } = useAuth();
  const insets = useSafeAreaInsets();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }
    setLoading(true);
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await signup({ fullName, email, password, phone, location });
    setLoading(false);
    if (success) {
      router.replace('/(tabs)');
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
          <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Create Your Account</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <Text style={[styles.title, { color: colors.text }]}>Join the Community</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Join our local marketplace to start buying and selling with neighbors near you.</Text>

          <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput style={[styles.input, { color: colors.text }]} placeholder="e.g. John Doe" placeholderTextColor={colors.textTertiary} value={fullName} onChangeText={setFullName} autoComplete="name" />
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Email</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput style={[styles.input, { color: colors.text }]} placeholder="name@example.com" placeholderTextColor={colors.textTertiary} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Password</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput style={[styles.input, { color: colors.text, flex: 1 }]} placeholder="Create a password" placeholderTextColor={colors.textTertiary} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} autoComplete="new-password" />
            <Pressable onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
              <Feather name={showPassword ? 'eye' : 'eye-off'} size={20} color={colors.textTertiary} />
            </Pressable>
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Phone Number</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput style={[styles.input, { color: colors.text }]} placeholder="+1 (555) 000-0000" placeholderTextColor={colors.textTertiary} value={phone} onChangeText={setPhone} keyboardType="phone-pad" autoComplete="tel" />
          </View>

          <View style={[styles.sectionHeader, { marginTop: 8 }]}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Additional Info</Text>
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Preferred Location</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <Ionicons name="location-outline" size={18} color={colors.textTertiary} style={{ marginRight: 8 }} />
            <TextInput style={[styles.input, { color: colors.text }]} placeholder="Set your neighborhood" placeholderTextColor={colors.textTertiary} value={location} onChangeText={setLocation} />
          </View>

          <View style={[styles.locationRow, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <View style={styles.locationInfo}>
              <Text style={[styles.locationLabel, { color: colors.text }]}>Enable Location Services</Text>
              <Text style={[styles.locationDesc, { color: colors.textTertiary }]}>Used for finding the best local deals, matching neighborhood deals, and more.</Text>
            </View>
            <Switch
              value={locationEnabled}
              onValueChange={setLocationEnabled}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFF"
            />
          </View>

          <Text style={[styles.termsText, { color: colors.textTertiary }]}>
            By clicking Sign Up, you agree to our <Text style={{ color: colors.primary }}>Terms of Service</Text> and <Text style={{ color: colors.primary }}>Privacy Policy</Text>
          </Text>

          <Pressable
            style={({ pressed }) => [styles.signupBtn, { backgroundColor: colors.primary, opacity: pressed || loading ? 0.85 : 1 }]}
            onPress={handleSignup}
            disabled={loading}
          >
            <Text style={styles.signupBtnText}>{loading ? 'Creating account...' : 'Sign Up'}</Text>
          </Pressable>

          <View style={styles.loginRow}>
            <Text style={[styles.loginText, { color: colors.textSecondary }]}>Already have an account? </Text>
            <Pressable onPress={() => router.push('/login')}>
              <Text style={[styles.loginLink, { color: colors.primary }]}>Log In</Text>
            </Pressable>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 8 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
  title: { fontSize: 24, fontFamily: 'Inter_700Bold', marginTop: 8, marginBottom: 8 },
  subtitle: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 20, marginBottom: 24 },
  label: { fontSize: 14, fontFamily: 'Inter_500Medium', marginBottom: 8, marginTop: 4 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', height: 50, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, marginBottom: 16 },
  input: { flex: 1, fontSize: 15, fontFamily: 'Inter_400Regular' },
  eyeBtn: { padding: 4 },
  sectionHeader: { marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  locationRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 16, gap: 12 },
  locationInfo: { flex: 1 },
  locationLabel: { fontSize: 14, fontFamily: 'Inter_500Medium', marginBottom: 4 },
  locationDesc: { fontSize: 12, fontFamily: 'Inter_400Regular', lineHeight: 16 },
  termsText: { fontSize: 12, fontFamily: 'Inter_400Regular', lineHeight: 18, textAlign: 'center', marginBottom: 20 },
  signupBtn: { height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  signupBtnText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  loginText: { fontSize: 14, fontFamily: 'Inter_400Regular' },
  loginLink: { fontSize: 14, fontFamily: 'Inter_600SemiBold' },
});
