import { View, Text, StyleSheet, Pressable, ScrollView, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

const sections = [
  { title: '1. Information We Collect', content: 'We collect information you provide when creating an account (name, email, phone number, location), transaction data (purchases, sales, payment information), usage data (app interactions, search history, browsing patterns), and device information (device type, operating system, unique identifiers).' },
  { title: '2. How We Use Your Information', content: 'Your information is used to: provide and improve our marketplace services; facilitate transactions between buyers and sellers; personalize your experience with local recommendations; send notifications about orders, messages, and deals; ensure platform safety and prevent fraud; comply with legal obligations.' },
  { title: '3. Location Data', content: 'We collect location data to show you nearby listings and calculate distances. You can control location access through your device settings and our Location Services settings. We only use approximate location for distance calculations shown to other users. Your exact address is never shared.' },
  { title: '4. Information Sharing', content: 'We share limited information with: other users (display name, profile picture, approximate location for listings); payment processors (to complete transactions securely); service providers (who help us operate the platform). We never sell your personal data to third parties.' },
  { title: '5. Data Security', content: 'We implement industry-standard security measures including encryption of data in transit and at rest, secure payment processing through certified providers, regular security audits, and access controls limiting employee access to personal data. No system is 100% secure, but we work hard to protect your information.' },
  { title: '6. Your Rights', content: 'You have the right to: access your personal data; correct inaccurate information; delete your account and data; export your data; opt out of marketing communications; control location sharing; manage notification preferences. Exercise these rights through Settings or by contacting support.' },
  { title: '7. Cookies and Tracking', content: 'We use cookies and similar technologies to improve your experience, remember preferences, analyze usage patterns, and serve relevant content. You can manage cookie preferences through your browser or device settings.' },
  { title: '8. Children\'s Privacy', content: 'LocalMarket is not intended for users under 18 years of age. We do not knowingly collect personal information from children. If you believe a child has provided us with personal data, please contact us immediately.' },
  { title: '9. Changes to Privacy Policy', content: 'We may update this Privacy Policy periodically. We will notify you of material changes through in-app notifications or email. Your continued use of the Service after changes constitutes acceptance of the updated policy.' },
  { title: '10. Contact Us', content: 'For privacy-related questions or to exercise your rights, contact our Data Protection Officer at privacy@localmarket.com or through the Help Center in the app. Response time is typically within 48 hours.' },
];

export default function PrivacyPolicyScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Privacy Policy</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.infoCard, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="shield-checkmark" size={24} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.primary }]}>Your privacy is important to us. We are committed to protecting your personal information.</Text>
        </View>

        <Text style={[styles.lastUpdated, { color: colors.textTertiary }]}>Last updated: January 15, 2026</Text>

        {sections.map((section, idx) => (
          <View key={idx} style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>{section.title}</Text>
            <Text style={[styles.sectionContent, { color: colors.textSecondary }]}>{section.content}</Text>
          </View>
        ))}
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
  infoCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 12, marginBottom: 16 },
  infoText: { flex: 1, fontSize: 13, fontFamily: 'Inter_500Medium', lineHeight: 18 },
  lastUpdated: { fontSize: 12, fontFamily: 'Inter_400Regular', marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', marginBottom: 8 },
  sectionContent: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 22 },
});
