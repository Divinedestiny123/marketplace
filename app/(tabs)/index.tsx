import { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, TextInput, Platform, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { useFavorites } from '@/context/FavoritesContext';
import { useNotifications } from '@/context/NotificationsContext';
import { products, categories } from '@/data/mockData';
import type { Product } from '@/data/mockData';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');
const CARD_GAP = 12;
const HORIZONTAL_PAD = 16;
const CARD_WIDTH = (width - HORIZONTAL_PAD * 2 - CARD_GAP) / 2;

function ProductCard({ item }: { item: Product }) {
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(item.id);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, { backgroundColor: colors.card, opacity: pressed ? 0.92 : 1 }]}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
    >
      <View style={styles.imageWrap}>
        <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" transition={200} />
        {item.isNegotiable && (
          <View style={[styles.badge, { backgroundColor: colors.primary }]}>
            <Text style={styles.badgeText}>NEGOTIABLE</Text>
          </View>
        )}
        <Pressable
          style={[styles.heartBtn, { backgroundColor: colors.card }]}
          onPress={() => {
            if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            toggleFavorite(item.id);
          }}
        >
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={18} color={liked ? colors.danger : colors.textTertiary} />
        </Pressable>
      </View>
      <View style={styles.cardInfo}>
        <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
        <View style={styles.priceRow}>
          <Text style={[styles.cardPrice, { color: colors.primary }]}>${item.price}</Text>
          {item.originalPrice && (
            <Text style={[styles.originalPrice, { color: colors.textTertiary }]}>${item.originalPrice}</Text>
          )}
        </View>
        <View style={styles.distRow}>
          <Ionicons name="location-outline" size={12} color={colors.textTertiary} />
          <Text style={[styles.distText, { color: colors.textTertiary }]}>{item.distance}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { colors } = useTheme();
  const { unreadCount } = useNotifications();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filtered = useMemo(() => {
    let result = products;
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q));
    }
    return result;
  }, [selectedCategory, search]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Local Deals</Text>
          </View>
          <View style={styles.headerActions}>
            <Pressable onPress={() => router.push('/favorites')} style={styles.headerIconBtn}>
              <Ionicons name="heart-outline" size={22} color={colors.text} />
            </Pressable>
            <Pressable onPress={() => router.push('/notifications')} style={styles.headerIconBtn}>
              <Ionicons name="notifications-outline" size={22} color={colors.text} />
              {unreadCount > 0 && (
                <View style={[styles.notifBadge, { backgroundColor: colors.danger }]}>
                  <Text style={styles.notifBadgeText}>{unreadCount > 9 ? '9+' : unreadCount}</Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>
        <View style={[styles.searchWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search local deals..."
            placeholderTextColor={colors.textTertiary}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
            </Pressable>
          )}
        </View>
      </View>

      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.catList}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.catChip,
                  {
                    backgroundColor: selectedCategory === item.id ? colors.primary : colors.inputBackground,
                    borderColor: selectedCategory === item.id ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setSelectedCategory(item.id)}
              >
                <Text
                  style={[
                    styles.catText,
                    { color: selectedCategory === item.id ? '#FFF' : colors.text },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            )}
          />
        }
        renderItem={({ item }) => <ProductCard item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color={colors.textTertiary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No items found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: HORIZONTAL_PAD, paddingBottom: 8 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerTitle: { fontSize: 26, fontFamily: 'Inter_700Bold', letterSpacing: -0.5 },
  headerActions: { flexDirection: 'row', gap: 4 },
  headerIconBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  notifBadge: { position: 'absolute', top: 4, right: 4, minWidth: 16, height: 16, borderRadius: 8, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 4 },
  notifBadgeText: { fontSize: 9, fontFamily: 'Inter_700Bold', color: '#FFF' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', height: 44, borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, gap: 8 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular' },
  catList: { paddingHorizontal: HORIZONTAL_PAD, paddingVertical: 12, gap: 8 },
  catChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  catText: { fontSize: 13, fontFamily: 'Inter_500Medium' },
  grid: { paddingHorizontal: HORIZONTAL_PAD, paddingBottom: 100 },
  columnWrapper: { gap: CARD_GAP, marginBottom: CARD_GAP },
  card: { width: CARD_WIDTH, borderRadius: 14, overflow: 'hidden' },
  imageWrap: { width: '100%', aspectRatio: 1, position: 'relative' },
  cardImage: { width: '100%', height: '100%', borderRadius: 14 },
  badge: { position: 'absolute', top: 8, left: 8, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  badgeText: { fontSize: 9, fontFamily: 'Inter_700Bold', color: '#FFF', letterSpacing: 0.5 },
  heartBtn: { position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 1 }, shadowRadius: 2, elevation: 2 },
  cardInfo: { paddingVertical: 8 },
  cardTitle: { fontSize: 13, fontFamily: 'Inter_500Medium', marginBottom: 2 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  cardPrice: { fontSize: 15, fontFamily: 'Inter_700Bold' },
  originalPrice: { fontSize: 12, fontFamily: 'Inter_400Regular', textDecorationLine: 'line-through' },
  distRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  distText: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 15, fontFamily: 'Inter_500Medium' },
});
