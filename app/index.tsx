import { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';

export default function WelcomeScreen() {
  const { colors } = useTheme();
  const { isLoggedIn, isGuest } = useAuth();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (isLoggedIn || isGuest) {
      router.replace('/(tabs)');
    }
  }, [isLoggedIn, isGuest]);

  if (isLoggedIn || isGuest) return null;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={['#065F46', '#059669', '#10B981']}
        style={styles.heroSection}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={[styles.heroContent, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 20) }]}>
          <View style={styles.iconContainer}>
            <Ionicons name="storefront" size={48} color="#FFFFFF" />
          </View>
          <Text style={styles.heroTitle}>LocalMarket</Text>
        </View>
      </LinearGradient>

      <View style={[styles.bottomSection, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 20) }]}>
        <Text style={[styles.title, { color: colors.text }]}>Connect with your{'\n'}community</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          The smartest way to buy, sell, and negotiate locally. Find unique items and friendly neighbors just around the corner.
        </Text>

        <Pressable
          style={({ pressed }) => [styles.primaryButton, { opacity: pressed ? 0.9 : 1, backgroundColor: colors.primary }]}
          onPress={() => router.push('/signup')}
        >
          <Text style={styles.primaryButtonText}>Create Account</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.secondaryButton, { opacity: pressed ? 0.9 : 1, borderColor: colors.border, backgroundColor: colors.card }]}
          onPress={() => router.push('/login')}
        >
          <Text style={[styles.secondaryButtonText, { color: colors.text }]}>Log In</Text>
        </Pressable>

        <Pressable onPress={() => { router.replace('/(tabs)'); }} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}>
          <Text style={[styles.guestText, { color: colors.primary }]}>Browse as Guest</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroSection: { flex: 1.1, justifyContent: 'flex-end', borderBottomLeftRadius: 32, borderBottomRightRadius: 32, overflow: 'hidden' },
  heroContent: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 },
  iconContainer: { width: 88, height: 88, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  heroTitle: { fontSize: 28, fontFamily: 'Inter_700Bold', color: '#FFFFFF', letterSpacing: -0.5 },
  bottomSection: { flex: 1, paddingHorizontal: 24, justifyContent: 'center', gap: 12 },
  title: { fontSize: 26, fontFamily: 'Inter_700Bold', textAlign: 'center', lineHeight: 34, letterSpacing: -0.5 },
  subtitle: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center', lineHeight: 22, marginBottom: 8, paddingHorizontal: 12 },
  primaryButton: { height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  primaryButtonText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#FFFFFF' },
  secondaryButton: { height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5 },
  secondaryButtonText: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  guestText: { fontSize: 14, fontFamily: 'Inter_500Medium', textAlign: 'center', paddingVertical: 8 },
});
