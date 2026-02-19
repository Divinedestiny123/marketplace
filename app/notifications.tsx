import { View, Text, StyleSheet, Pressable, FlatList, Platform, Switch } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import { useNotifications } from '@/context/NotificationsContext';
import type { AppNotification } from '@/context/NotificationsContext';
import * as Haptics from 'expo-haptics';

const typeIcons: Record<string, string> = {
  order: 'receipt-outline',
  message: 'chatbubble-outline',
  promo: 'pricetag-outline',
  system: 'megaphone-outline',
};

const typeColors: Record<string, string> = {
  order: '#3B82F6',
  message: '#10B981',
  promo: '#F59E0B',
  system: '#8B5CF6',
};

function NotificationItem({ item, colors, onPress }: { item: AppNotification; colors: any; onPress: () => void }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.notifItem, { backgroundColor: item.read ? 'transparent' : colors.primaryLight, borderBottomColor: colors.borderLight, opacity: pressed ? 0.85 : 1 }]}
      onPress={onPress}
    >
      <View style={[styles.notifIcon, { backgroundColor: typeColors[item.type] + '20' }]}>
        <Ionicons name={typeIcons[item.type] as any} size={20} color={typeColors[item.type]} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.notifTitle, { color: colors.text, fontFamily: item.read ? 'Inter_500Medium' : 'Inter_600SemiBold' }]}>{item.title}</Text>
        <Text style={[styles.notifBody, { color: colors.textSecondary }]} numberOfLines={2}>{item.body}</Text>
        <Text style={[styles.notifTime, { color: colors.textTertiary }]}>{item.timestamp}</Text>
      </View>
      {!item.read && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
    </Pressable>
  );
}

export default function NotificationsScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { notifications, unreadCount, notificationsEnabled, setNotificationsEnabled, markAsRead, markAllRead } = useNotifications();

  const handleMarkRead = (id: string) => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    markAsRead(id);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Notifications</Text>
        {unreadCount > 0 ? (
          <Pressable onPress={markAllRead} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, paddingHorizontal: 8 }]}>
            <Text style={[styles.markAllText, { color: colors.primary }]}>Read All</Text>
          </Pressable>
        ) : <View style={{ width: 60 }} />}
      </View>

      <View style={[styles.toggleRow, { backgroundColor: colors.card, borderColor: colors.border, marginHorizontal: 16, marginBottom: 12 }]}>
        <View style={[styles.toggleIcon, { backgroundColor: colors.primaryLight }]}>
          <Ionicons name="notifications" size={18} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleLabel, { color: colors.text }]}>Push Notifications</Text>
          <Text style={[styles.toggleDesc, { color: colors.textTertiary }]}>Receive alerts for offers, messages & deals</Text>
        </View>
        <Switch value={notificationsEnabled} onValueChange={setNotificationsEnabled} trackColor={{ false: colors.border, true: colors.primary }} thumbColor="#FFF" />
      </View>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <NotificationItem item={item} colors={colors} onPress={() => handleMarkRead(item.id)} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="notifications-off-outline" size={48} color={colors.textTertiary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No notifications</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>You're all caught up!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 17, fontFamily: 'Inter_600SemiBold', textAlign: 'center' },
  markAllText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  toggleRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 14, borderWidth: 1, gap: 12 },
  toggleIcon: { width: 34, height: 34, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  toggleLabel: { fontSize: 14, fontFamily: 'Inter_600SemiBold', marginBottom: 2 },
  toggleDesc: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  notifItem: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 0.5, alignItems: 'center', gap: 12 },
  notifIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  notifTitle: { fontSize: 14, marginBottom: 2 },
  notifBody: { fontSize: 13, fontFamily: 'Inter_400Regular', lineHeight: 18, marginBottom: 4 },
  notifTime: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  unreadDot: { width: 8, height: 8, borderRadius: 4 },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 8 },
  emptyTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular' },
});
