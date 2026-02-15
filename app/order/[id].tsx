import { View, Text, StyleSheet, Pressable, ScrollView, Platform, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { sampleConversations } from '@/data/mockData';
import * as Haptics from 'expo-haptics';

export default function OrderConfirmScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const conversation = sampleConversations.find((c) => c.id === id);

  const price = conversation?.negotiatedPrice || conversation?.productPrice || 45;
  const productTitle = conversation?.productTitle || 'Item';
  const productImage = conversation?.productImage || '';

  const handleConfirm = () => {
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Order Confirmed', 'Your order has been placed successfully!', [
      { text: 'OK', onPress: () => router.back() },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Confirm Your Order</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 0) + 100 }]}>
        <View style={[styles.priceCard, { backgroundColor: colors.primaryLight }]}>
          <View style={styles.priceRow}>
            <Ionicons name="checkmark-circle" size={18} color={colors.primary} />
            <Text style={[styles.priceLabel, { color: colors.primary }]}>NEGOTIATED PRICE</Text>
          </View>
          <Text style={[styles.priceValue, { color: colors.text }]}>${price.toFixed(2)} <Text style={styles.priceCurrency}>USD</Text></Text>
          <Text style={[styles.priceNote, { color: colors.textSecondary }]}>Price agreed during negotiation on Oct 24</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Item Summary</Text>
            <Text style={[styles.itemCount, { color: colors.textTertiary }]}>1 Item</Text>
          </View>
          <View style={[styles.itemCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Image source={{ uri: productImage }} style={styles.itemImage} contentFit="cover" transition={200} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.itemTitle, { color: colors.text }]} numberOfLines={1}>{productTitle}</Text>
              <Text style={[styles.itemCondition, { color: colors.textSecondary }]}>Condition: Excellent</Text>
              {conversation?.sellerName && (
                <View style={styles.sellerBadge}>
                  <Ionicons name="checkmark-circle" size={12} color={colors.primary} />
                  <Text style={[styles.sellerBadgeText, { color: colors.primary }]}>Verified Seller</Text>
                </View>
              )}
            </View>
            <Text style={[styles.itemPrice, { color: colors.text }]}>${price.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Delivery Address</Text>
            <Pressable>
              <Text style={[styles.editLink, { color: colors.primary }]}>Edit</Text>
            </Pressable>
          </View>
          <View style={[styles.addressCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="location" size={20} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.addressName, { color: colors.text }]}>Alex Johnson</Text>
              <Text style={[styles.addressLine, { color: colors.textSecondary }]}>1421 Evergreen Terrace</Text>
              <Text style={[styles.addressLine, { color: colors.textSecondary }]}>Springfield, IL 62704</Text>
              <Text style={[styles.addressLine, { color: colors.textSecondary }]}>+1(555) 012-3456</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Method</Text>
          <View style={[styles.paymentCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.paymentIcon, { backgroundColor: colors.primaryLight }]}>
              <Ionicons name="card" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.paymentLabel, { color: colors.text }]}>Credit Card</Text>
              <Text style={[styles.paymentSub, { color: colors.textTertiary }]}>**** **** **** 4242</Text>
            </View>
            <Pressable>
              <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
            </Pressable>
          </View>
        </View>

        <View style={[styles.totalRow, { borderTopColor: colors.border }]}>
          <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Total Amount:</Text>
          <Text style={[styles.totalValue, { color: colors.text }]}>${price.toFixed(2)}</Text>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 16) }]}>
        <Pressable
          style={({ pressed }) => [styles.confirmBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 }]}
          onPress={handleConfirm}
        >
          <Text style={styles.confirmBtnText}>Confirm Order</Text>
          <Ionicons name="arrow-forward" size={18} color="#FFF" />
        </Pressable>
        <View style={styles.secureRow}>
          <Ionicons name="lock-closed" size={12} color={colors.textTertiary} />
          <Text style={[styles.secureText, { color: colors.textTertiary }]}>SECURE ENCRYPTED CHECKOUT</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 17, fontFamily: 'Inter_600SemiBold', textAlign: 'center' },
  scrollContent: { paddingHorizontal: 16 },
  priceCard: { padding: 20, borderRadius: 14, marginBottom: 20, alignItems: 'center' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  priceLabel: { fontSize: 11, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  priceValue: { fontSize: 36, fontFamily: 'Inter_700Bold', marginBottom: 4 },
  priceCurrency: { fontSize: 16, fontFamily: 'Inter_400Regular' },
  priceNote: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  section: { marginBottom: 20 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  itemCount: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  editLink: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  itemCard: { flexDirection: 'row', padding: 12, borderRadius: 14, borderWidth: 1, gap: 12, alignItems: 'center' },
  itemImage: { width: 56, height: 56, borderRadius: 10 },
  itemTitle: { fontSize: 14, fontFamily: 'Inter_500Medium', marginBottom: 2 },
  itemCondition: { fontSize: 12, fontFamily: 'Inter_400Regular', marginBottom: 4 },
  sellerBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  sellerBadgeText: { fontSize: 11, fontFamily: 'Inter_500Medium' },
  itemPrice: { fontSize: 16, fontFamily: 'Inter_700Bold' },
  addressCard: { flexDirection: 'row', padding: 14, borderRadius: 14, borderWidth: 1, gap: 12, alignItems: 'flex-start' },
  addressName: { fontSize: 15, fontFamily: 'Inter_600SemiBold', marginBottom: 4 },
  addressLine: { fontSize: 13, fontFamily: 'Inter_400Regular', lineHeight: 20 },
  paymentCard: { flexDirection: 'row', padding: 14, borderRadius: 14, borderWidth: 1, gap: 12, alignItems: 'center' },
  paymentIcon: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  paymentLabel: { fontSize: 14, fontFamily: 'Inter_500Medium' },
  paymentSub: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderTopWidth: 1 },
  totalLabel: { fontSize: 14, fontFamily: 'Inter_500Medium' },
  totalValue: { fontSize: 20, fontFamily: 'Inter_700Bold' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  confirmBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 52, borderRadius: 14 },
  confirmBtnText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
  secureRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingTop: 10 },
  secureText: { fontSize: 10, fontFamily: 'Inter_500Medium', letterSpacing: 0.5 },
});
