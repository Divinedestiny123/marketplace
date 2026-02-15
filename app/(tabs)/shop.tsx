import { useState } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, Platform, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { sampleOrders, products } from '@/data/mockData';
import type { Order } from '@/data/mockData';
import * as Haptics from 'expo-haptics';
import { router } from 'expo-router';

function StatCard({ label, value, sub, colors }: { label: string; value: string; sub?: string; colors: any }) {
  return (
    <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      {sub && <Text style={[styles.statSub, { color: colors.primary }]}>{sub}</Text>}
    </View>
  );
}

function OrderItem({ item, colors }: { item: Order; colors: any }) {
  const statusColors: Record<string, { bg: string; text: string; label: string }> = {
    to_confirm: { bg: colors.warningLight, text: colors.warning, label: 'To Confirm' },
    to_ship: { bg: colors.primaryLight, text: colors.primary, label: 'To Ship' },
    shipped: { bg: colors.primaryLight, text: colors.primary, label: 'Shipped' },
    delivered: { bg: colors.successLight, text: colors.success, label: 'Delivered' },
    completed: { bg: colors.successLight, text: colors.success, label: 'Completed' },
  };
  const status = statusColors[item.status];

  const getActionButton = () => {
    switch (item.status) {
      case 'to_confirm':
        return (
          <Pressable style={[styles.actionBtn, { backgroundColor: colors.primary }]} onPress={() => { if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}>
            <Ionicons name="checkmark" size={16} color="#FFF" />
            <Text style={styles.actionBtnText}>Confirm Order</Text>
          </Pressable>
        );
      case 'to_ship':
      case 'shipped':
        return (
          <Pressable style={[styles.actionBtn, { backgroundColor: colors.primary }]} onPress={() => { if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}>
            <Ionicons name="cube-outline" size={16} color="#FFF" />
            <Text style={styles.actionBtnText}>Mark as Shipped</Text>
          </Pressable>
        );
      case 'delivered':
        return (
          <Pressable style={[styles.actionBtn, { backgroundColor: colors.primary }]} onPress={() => { if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); }}>
            <Ionicons name="checkmark-done" size={16} color="#FFF" />
            <Text style={styles.actionBtnText}>Mark as Delivered</Text>
          </Pressable>
        );
      default: return null;
    }
  };

  return (
    <View style={[styles.orderCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.orderTop}>
        <View style={[styles.orderAvatar, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="person" size={16} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.orderBuyer, { color: colors.text }]}>{item.buyerName}</Text>
          <Text style={[styles.orderDate, { color: colors.textTertiary }]}>Buyer</Text>
        </View>
        <View style={[styles.orderStatus, { backgroundColor: status.bg }]}>
          <Text style={[styles.orderStatusText, { color: status.text }]}>{status.label}</Text>
        </View>
      </View>
      <View style={styles.orderProduct}>
        <Image source={{ uri: item.productImage }} style={styles.orderImage} contentFit="cover" transition={200} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.orderTitle, { color: colors.text }]} numberOfLines={1}>{item.productTitle}</Text>
          <Text style={[styles.orderPrice, { color: colors.textSecondary }]}>${item.price.toFixed(2)}</Text>
        </View>
      </View>
      {getActionButton()}
    </View>
  );
}

export default function ShopScreen() {
  const { colors } = useTheme();
  const { user, isLoggedIn } = useAuth();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'all' | 'confirm' | 'ship' | 'completed'>('all');

  const filteredOrders = sampleOrders.filter((o) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'confirm') return o.status === 'to_confirm';
    if (activeTab === 'ship') return o.status === 'to_ship' || o.status === 'shipped';
    if (activeTab === 'completed') return o.status === 'delivered' || o.status === 'completed';
    return true;
  });

  const totalSales = sampleOrders.reduce((sum, o) => sum + o.price, 0);

  if (!isLoggedIn) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>My Shop</Text>
        </View>
        <View style={styles.empty}>
          <Ionicons name="bag-outline" size={48} color={colors.textTertiary} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>Sign in to sell</Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Create an account to start listing items and managing orders</Text>
          <Pressable style={[styles.signInBtn, { backgroundColor: colors.primary }]} onPress={() => router.push('/login')}>
            <Text style={styles.signInText}>Sign In</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <View style={styles.headerRow}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Seller Dashboard</Text>
          <Pressable style={[styles.addBtn, { backgroundColor: colors.primary }]}>
            <Ionicons name="add" size={22} color="#FFF" />
          </Pressable>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.statsRow}>
          <StatCard label="Total Sales" value={`$${totalSales.toFixed(2)}`} sub="All time" colors={colors} />
          <StatCard label="Active Orders" value={sampleOrders.length.toString()} sub={`${sampleOrders.filter(o => o.status === 'to_confirm').length} pending`} colors={colors} />
        </View>

        <View style={styles.tabsRow}>
          {[
            { key: 'all' as const, label: 'All' },
            { key: 'confirm' as const, label: 'To Confirm' },
            { key: 'ship' as const, label: 'To Ship' },
            { key: 'completed' as const, label: 'Completed' },
          ].map((tab) => (
            <Pressable
              key={tab.key}
              style={[styles.tabItem, activeTab === tab.key && { borderBottomColor: colors.primary, borderBottomWidth: 2 }]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, { color: activeTab === tab.key ? colors.primary : colors.textSecondary }]}>{tab.label}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.ordersSection}>
          <View style={styles.ordersSectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Orders</Text>
            <Pressable>
              <Text style={[styles.markAll, { color: colors.primary }]}>Mark all as seen</Text>
            </Pressable>
          </View>
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => <OrderItem key={order.id} item={order} colors={colors} />)
          ) : (
            <View style={styles.emptyOrders}>
              <Ionicons name="receipt-outline" size={36} color={colors.textTertiary} />
              <Text style={[styles.emptyOrdersText, { color: colors.textSecondary }]}>No orders in this category</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 8 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { fontSize: 26, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
  addBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  statsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginTop: 8, marginBottom: 16 },
  statCard: { flex: 1, padding: 16, borderRadius: 14, borderWidth: 1 },
  statLabel: { fontSize: 12, fontFamily: 'Inter_500Medium', marginBottom: 4 },
  statValue: { fontSize: 24, fontFamily: 'Inter_700Bold', marginBottom: 2 },
  statSub: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  tabsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 4, marginBottom: 16 },
  tabItem: { flex: 1, paddingVertical: 10, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabText: { fontSize: 12, fontFamily: 'Inter_500Medium' },
  ordersSection: { paddingHorizontal: 16 },
  ordersSectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  markAll: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  orderCard: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  orderTop: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  orderAvatar: { width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  orderBuyer: { fontSize: 14, fontFamily: 'Inter_600SemiBold' },
  orderDate: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  orderStatus: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  orderStatusText: { fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  orderProduct: { flexDirection: 'row', gap: 12, alignItems: 'center', marginBottom: 12 },
  orderImage: { width: 56, height: 56, borderRadius: 10 },
  orderTitle: { fontSize: 14, fontFamily: 'Inter_500Medium', marginBottom: 2 },
  orderPrice: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  actionBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, height: 42, borderRadius: 10 },
  actionBtnText: { fontSize: 14, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40, gap: 12 },
  emptyTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center', lineHeight: 20 },
  signInBtn: { paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  signInText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
  emptyOrders: { alignItems: 'center', paddingVertical: 40, gap: 8 },
  emptyOrdersText: { fontSize: 14, fontFamily: 'Inter_400Regular' },
});
