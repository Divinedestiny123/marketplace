import { View, Text, StyleSheet, Pressable, ScrollView, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

const sections = [
  { title: '1. Acceptance of Terms', content: 'By accessing and using LocalMarket ("the Service"), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service. These terms apply to all users, including buyers, sellers, and visitors.' },
  { title: '2. User Accounts', content: 'You must create an account to buy or sell on LocalMarket. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account. You must provide accurate, current, and complete information during registration. You must be at least 18 years old to create an account.' },
  { title: '3. Listing and Selling', content: 'Sellers are responsible for the accuracy of their listings, including descriptions, prices, and photos. Items must be legal, not counterfeit, and comply with all applicable laws. LocalMarket reserves the right to remove any listing that violates these terms. Sellers must honor agreed-upon prices after negotiation.' },
  { title: '4. Buying and Transactions', content: 'Buyers agree to pay the agreed price for items. All negotiations are binding once both parties accept. LocalMarket is not responsible for the quality or condition of items beyond what is described in the listing. Buyers should inspect items before completing a transaction when meeting in person.' },
  { title: '5. Prohibited Activities', content: 'Users must not: post fraudulent or misleading listings; harass, threaten, or abuse other users; use the platform for illegal activities; attempt to circumvent our payment or safety systems; create multiple accounts to evade bans; scrape or collect data from the platform without permission.' },
  { title: '6. Privacy and Data', content: 'Your use of LocalMarket is also governed by our Privacy Policy. We collect and process personal data as described in the Privacy Policy. By using the Service, you consent to this data processing. Location data is used to provide local marketplace features.' },
  { title: '7. Intellectual Property', content: 'All content on LocalMarket, including logos, text, graphics, and software, is the property of LocalMarket or its licensors. Users retain ownership of content they post but grant LocalMarket a license to use, display, and distribute such content on the platform.' },
  { title: '8. Limitation of Liability', content: 'LocalMarket is provided "as is" without warranties. We are not liable for any disputes between buyers and sellers. Our total liability shall not exceed the amount paid for the transaction in question. We are not responsible for third-party content or services.' },
  { title: '9. Changes to Terms', content: 'We may update these Terms of Service at any time. Continued use of the Service after changes constitutes acceptance of the new terms. We will notify users of material changes via email or in-app notification.' },
  { title: '10. Contact', content: 'For questions about these Terms of Service, contact us at support@localmarket.com or through the Help Center in the app.' },
];

export default function TermsOfServiceScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Terms of Service</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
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
  lastUpdated: { fontSize: 12, fontFamily: 'Inter_400Regular', marginBottom: 20 },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold', marginBottom: 8 },
  sectionContent: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 22 },
});
