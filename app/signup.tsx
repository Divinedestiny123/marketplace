import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, TextInput, ScrollView, Alert, Platform, KeyboardAvoidingView, Switch } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import * as Haptics from 'expo-haptics';

type AccountType = 'buyer' | 'seller' | null;

export default function SignupScreen() {
  const { colors } = useTheme();
  const { signup } = useAuth();
  const insets = useSafeAreaInsets();
  const [accountType, setAccountType] = useState<AccountType>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [locationEnabled, setLocationEnabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [businessCategory, setBusinessCategory] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');

  const handleSignup = async () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }
    if (accountType === 'seller' && !businessName.trim()) {
      Alert.alert('Missing Fields', 'Please enter your store or business name.');
      return;
    }
    setLoading(true);
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const success = await signup({
      fullName, email, password, phone, location,
      isSeller: accountType === 'seller',
      businessName: accountType === 'seller' ? businessName : undefined,
      businessCategory: accountType === 'seller' ? businessCategory : undefined,
      businessDescription: accountType === 'seller' ? businessDescription : undefined,
    });
    setLoading(false);
    if (success) {
      router.replace('/(tabs)');
    }
  };

  if (!accountType) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
          <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Create Account</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.typeContent}>
          <Text style={[styles.typeTitle, { color: colors.text }]}>How will you use LocalMarket?</Text>
          <Text style={[styles.typeSubtitle, { color: colors.textSecondary }]}>Choose your account type. You can always switch later.</Text>

          <Pressable
            style={({ pressed }) => [styles.typeCard, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.92 : 1 }]}
            onPress={() => setAccountType('buyer')}
          >
            <View style={[styles.typeIconCircle, { backgroundColor: '#DBEAFE' }]}>
              <Ionicons name="bag-handle-outline" size={28} color="#3B82F6" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.typeCardTitle, { color: colors.text }]}>Sign up as Buyer</Text>
              <Text style={[styles.typeCardDesc, { color: colors.textSecondary }]}>Browse, negotiate, and purchase items from local sellers in your neighborhood</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.typeCard, { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.92 : 1 }]}
            onPress={() => setAccountType('seller')}
          >
            <View style={[styles.typeIconCircle, { backgroundColor: '#D1FAE5' }]}>
              <Ionicons name="storefront-outline" size={28} color="#10B981" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.typeCardTitle, { color: colors.text }]}>Sign up as Seller</Text>
              <Text style={[styles.typeCardDesc, { color: colors.textSecondary }]}>List your products, manage orders, and grow your local business</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </Pressable>

          <View style={styles.loginRow}>
            <Text style={[styles.loginText, { color: colors.textSecondary }]}>Already have an account? </Text>
            <Pressable onPress={() => router.push('/login')}>
              <Text style={[styles.loginLink, { color: colors.primary }]}>Log In</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
          <Pressable onPress={() => setAccountType(null)} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>{accountType === 'seller' ? 'Seller Account' : 'Buyer Account'}</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={[styles.typeBadge, { backgroundColor: accountType === 'seller' ? '#D1FAE5' : '#DBEAFE' }]}>
            <Ionicons name={accountType === 'seller' ? 'storefront-outline' : 'bag-handle-outline'} size={16} color={accountType === 'seller' ? '#10B981' : '#3B82F6'} />
            <Text style={[styles.typeBadgeText, { color: accountType === 'seller' ? '#10B981' : '#3B82F6' }]}>
              {accountType === 'seller' ? 'Seller Account' : 'Buyer Account'}
            </Text>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{accountType === 'seller' ? 'Set up your store' : 'Join the Community'}</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {accountType === 'seller' ? 'Fill in your details to start selling on LocalMarket.' : 'Create your account to start discovering local deals.'}
          </Text>

          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>PERSONAL INFORMATION</Text>

          <Text style={[styles.label, { color: colors.text }]}>Full Name *</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput style={[styles.input, { color: colors.text }]} placeholder="e.g. John Doe" placeholderTextColor={colors.textTertiary} value={fullName} onChangeText={setFullName} autoComplete="name" />
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Email *</Text>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput style={[styles.input, { color: colors.text }]} placeholder="name@example.com" placeholderTextColor={colors.textTertiary} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
          </View>

          <Text style={[styles.label, { color: colors.text }]}>Password *</Text>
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

          {accountType === 'seller' && (
            <>
              <Text style={[styles.sectionHeader, { color: colors.textSecondary, marginTop: 8 }]}>STORE INFORMATION</Text>

              <Text style={[styles.label, { color: colors.text }]}>Store / Business Name *</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                <Ionicons name="storefront-outline" size={18} color={colors.textTertiary} style={{ marginRight: 8 }} />
                <TextInput style={[styles.input, { color: colors.text }]} placeholder="Your store name" placeholderTextColor={colors.textTertiary} value={businessName} onChangeText={setBusinessName} />
              </View>

              <Text style={[styles.label, { color: colors.text }]}>Category</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                <Ionicons name="grid-outline" size={18} color={colors.textTertiary} style={{ marginRight: 8 }} />
                <TextInput style={[styles.input, { color: colors.text }]} placeholder="e.g. Electronics, Clothing, Home" placeholderTextColor={colors.textTertiary} value={businessCategory} onChangeText={setBusinessCategory} />
              </View>

              <Text style={[styles.label, { color: colors.text }]}>Store Description</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder, height: 80, alignItems: 'flex-start', paddingTop: 12 }]}>
                <TextInput style={[styles.input, { color: colors.text, textAlignVertical: 'top' }]} placeholder="Tell buyers about your store..." placeholderTextColor={colors.textTertiary} value={businessDescription} onChangeText={setBusinessDescription} multiline numberOfLines={3} />
              </View>
            </>
          )}

          <Text style={[styles.sectionHeader, { color: colors.textSecondary, marginTop: 8 }]}>LOCATION</Text>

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
  typeContent: { flex: 1, paddingHorizontal: 24, paddingTop: 20 },
  typeTitle: { fontSize: 24, fontFamily: 'Inter_700Bold', marginBottom: 8 },
  typeSubtitle: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 20, marginBottom: 32 },
  typeCard: { flexDirection: 'row', alignItems: 'center', padding: 18, borderRadius: 16, borderWidth: 1, gap: 14, marginBottom: 14 },
  typeIconCircle: { width: 52, height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  typeCardTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', marginBottom: 4 },
  typeCardDesc: { fontSize: 13, fontFamily: 'Inter_400Regular', lineHeight: 18 },
  typeBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginBottom: 12, marginTop: 4 },
  typeBadgeText: { fontSize: 12, fontFamily: 'Inter_600SemiBold' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingBottom: 40 },
  title: { fontSize: 24, fontFamily: 'Inter_700Bold', marginBottom: 8 },
  subtitle: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 20, marginBottom: 20 },
  sectionHeader: { fontSize: 12, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, marginBottom: 12, marginTop: 4 },
  label: { fontSize: 14, fontFamily: 'Inter_500Medium', marginBottom: 8, marginTop: 4 },
  inputWrap: { flexDirection: 'row', alignItems: 'center', height: 50, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, marginBottom: 16 },
  input: { flex: 1, fontSize: 15, fontFamily: 'Inter_400Regular' },
  eyeBtn: { padding: 4 },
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
