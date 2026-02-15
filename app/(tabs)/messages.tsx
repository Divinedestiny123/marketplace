import { View, Text, StyleSheet, Pressable, FlatList, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { sampleConversations } from '@/data/mockData';
import type { Conversation } from '@/data/mockData';

function ConversationItem({ item }: { item: Conversation }) {
  const { colors } = useTheme();
  return (
    <Pressable
      style={({ pressed }) => [styles.convItem, { borderBottomColor: colors.borderLight, opacity: pressed ? 0.92 : 1 }]}
      onPress={() => router.push({ pathname: '/chat/[id]', params: { id: item.id } })}
    >
      <Image source={{ uri: item.productImage }} style={styles.convImage} contentFit="cover" transition={200} />
      <View style={styles.convContent}>
        <View style={styles.convTop}>
          <Text style={[styles.convName, { color: colors.text }]} numberOfLines={1}>{item.sellerName}</Text>
          <Text style={[styles.convTime, { color: colors.textTertiary }]}>{item.lastMessageTime}</Text>
        </View>
        <Text style={[styles.convProduct, { color: colors.textSecondary }]} numberOfLines={1}>{item.productTitle} - ${item.productPrice}</Text>
        <View style={styles.convBottom}>
          <Text style={[styles.convMessage, { color: colors.textSecondary }]} numberOfLines={1}>{item.lastMessage}</Text>
          {item.unreadCount > 0 && (
            <View style={[styles.unreadBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.unreadText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
      {item.status === 'agreed' && (
        <View style={[styles.statusTag, { backgroundColor: colors.successLight }]}>
          <Text style={[styles.statusText, { color: colors.success }]}>Agreed</Text>
        </View>
      )}
      {item.status === 'negotiating' && (
        <View style={[styles.statusTag, { backgroundColor: colors.warningLight }]}>
          <Text style={[styles.statusText, { color: colors.warning }]}>Offer</Text>
        </View>
      )}
    </Pressable>
  );
}

export default function MessagesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Messages</Text>
      </View>

      <FlatList
        data={sampleConversations}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ConversationItem item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="chatbubble-ellipses-outline" size={48} color={colors.textTertiary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No messages yet</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Start browsing deals and message sellers to negotiate</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 8 },
  headerTitle: { fontSize: 26, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
  list: { paddingBottom: 100 },
  convItem: { flexDirection: 'row', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, alignItems: 'center' },
  convImage: { width: 56, height: 56, borderRadius: 12, marginRight: 12 },
  convContent: { flex: 1 },
  convTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 },
  convName: { fontSize: 15, fontFamily: 'Inter_600SemiBold', flex: 1 },
  convTime: { fontSize: 11, fontFamily: 'Inter_400Regular', marginLeft: 8 },
  convProduct: { fontSize: 12, fontFamily: 'Inter_400Regular', marginBottom: 2 },
  convBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  convMessage: { fontSize: 13, fontFamily: 'Inter_400Regular', flex: 1 },
  unreadBadge: { width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginLeft: 8 },
  unreadText: { fontSize: 10, fontFamily: 'Inter_700Bold', color: '#FFF' },
  statusTag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, marginLeft: 8 },
  statusText: { fontSize: 10, fontFamily: 'Inter_600SemiBold' },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 8, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center', lineHeight: 20 },
});
