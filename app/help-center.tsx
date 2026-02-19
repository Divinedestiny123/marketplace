import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Platform, TextInput } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

const faqData = [
  { id: '1', question: 'How do I list an item for sale?', answer: 'Go to the Sell tab, tap the + button, and fill in your item details including photos, description, price, and condition. Your listing will be visible to nearby buyers.' },
  { id: '2', question: 'How does price negotiation work?', answer: 'When viewing a product marked as "Negotiable", tap "Message Seller to Negotiate". You can chat directly and send offers. Once both parties agree on a price, you can proceed to checkout.' },
  { id: '3', question: 'How do I make a payment?', answer: 'After agreeing on a price, go to "Confirm Order". Select your payment method and confirm. We support credit cards, debit cards, and PayPal.' },
  { id: '4', question: 'Is my personal information safe?', answer: 'Yes! We take your privacy seriously. Your exact location is never shared. We use encryption for all transactions and personal data storage.' },
  { id: '5', question: 'How do I report a suspicious listing?', answer: 'On any product page, tap the three dots menu and select "Report". Our team reviews all reports within 24 hours and takes appropriate action.' },
  { id: '6', question: 'Can I return an item?', answer: 'Returns depend on the seller\'s policy. We recommend discussing return terms with the seller before completing a purchase. LocalMarket provides buyer protection for qualifying transactions.' },
  { id: '7', question: 'How do I change my location?', answer: 'Go to Settings > Location Services to update your location. You can enable automatic location detection or manually set your preferred neighborhood.' },
  { id: '8', question: 'What are seller verification badges?', answer: 'Verified sellers have completed our identity verification process. Look for the green checkmark next to their name for added trust and security.' },
];

function FAQItem({ item, colors }: { item: typeof faqData[0]; colors: any }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Pressable style={[styles.faqItem, { borderBottomColor: colors.borderLight }]} onPress={() => setExpanded(!expanded)}>
      <View style={styles.faqHeader}>
        <Text style={[styles.faqQuestion, { color: colors.text }]}>{item.question}</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textTertiary} />
      </View>
      {expanded && <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>{item.answer}</Text>}
    </Pressable>
  );
}

export default function HelpCenterScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');

  const filtered = search.trim()
    ? faqData.filter((f) => f.question.toLowerCase().includes(search.toLowerCase()) || f.answer.toLowerCase().includes(search.toLowerCase()))
    : faqData;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Help Center</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={[styles.heroCard, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="help-buoy" size={32} color={colors.primary} />
          <Text style={[styles.heroTitle, { color: colors.text }]}>How can we help?</Text>
          <Text style={[styles.heroDesc, { color: colors.textSecondary }]}>Find answers to common questions below</Text>
        </View>

        <View style={[styles.searchWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput style={[styles.searchInput, { color: colors.text }]} placeholder="Search help topics..." placeholderTextColor={colors.textTertiary} value={search} onChangeText={setSearch} />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>FREQUENTLY ASKED QUESTIONS</Text>

        {filtered.map((item) => <FAQItem key={item.id} item={item} colors={colors} />)}

        {filtered.length === 0 && (
          <View style={styles.emptySearch}>
            <Ionicons name="search-outline" size={36} color={colors.textTertiary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No results found</Text>
          </View>
        )}

        <View style={[styles.contactCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.contactTitle, { color: colors.text }]}>Still need help?</Text>
          <Text style={[styles.contactDesc, { color: colors.textSecondary }]}>Our support team is available 24/7</Text>
          <Pressable style={[styles.contactBtn, { backgroundColor: colors.primary }]}>
            <Ionicons name="mail-outline" size={18} color="#FFF" />
            <Text style={styles.contactBtnText}>Contact Support</Text>
          </Pressable>
        </View>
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
  heroCard: { alignItems: 'center', padding: 24, borderRadius: 16, marginBottom: 16, gap: 6 },
  heroTitle: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  heroDesc: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', height: 44, borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, gap: 8, marginBottom: 20 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular' },
  sectionTitle: { fontSize: 12, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, marginBottom: 8 },
  faqItem: { paddingVertical: 14, borderBottomWidth: 0.5 },
  faqHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  faqQuestion: { fontSize: 14, fontFamily: 'Inter_500Medium', flex: 1, marginRight: 8 },
  faqAnswer: { fontSize: 13, fontFamily: 'Inter_400Regular', lineHeight: 20, marginTop: 10 },
  emptySearch: { alignItems: 'center', paddingVertical: 30, gap: 8 },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular' },
  contactCard: { alignItems: 'center', padding: 24, borderRadius: 16, borderWidth: 1, marginTop: 24, gap: 8 },
  contactTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
  contactDesc: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  contactBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  contactBtnText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
});
