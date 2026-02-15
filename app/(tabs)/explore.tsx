import { useState, useMemo } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, TextInput, Platform } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { products } from '@/data/mockData';
import type { Product } from '@/data/mockData';

function ExploreCard({ item }: { item: Product }) {
  const { colors } = useTheme();
  return (
    <Pressable
      style={({ pressed }) => [styles.card, { backgroundColor: colors.card, borderColor: colors.borderLight, opacity: pressed ? 0.92 : 1 }]}
      onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" transition={200} />
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={2}>{item.title}</Text>
        <Text style={[styles.cardPrice, { color: colors.primary }]}>${item.price}</Text>
        <View style={styles.cardMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="location-outline" size={12} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textTertiary }]}>{item.distance}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textTertiary }]}>{item.postedDate}</Text>
          </View>
        </View>
        <View style={styles.sellerRow}>
          <View style={[styles.avatarSmall, { backgroundColor: colors.primaryLight }]}>
            <Ionicons name="person" size={12} color={colors.primary} />
          </View>
          <Text style={[styles.sellerName, { color: colors.textSecondary }]}>{item.seller.name}</Text>
          {item.seller.verified && <Ionicons name="checkmark-circle" size={14} color={colors.primary} />}
        </View>
      </View>
    </Pressable>
  );
}

export default function ExploreScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'price_low' | 'price_high' | 'distance'>('newest');

  const sorted = useMemo(() => {
    let result = [...products];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    switch (sortBy) {
      case 'price_low': result.sort((a, b) => a.price - b.price); break;
      case 'price_high': result.sort((a, b) => b.price - a.price); break;
      case 'distance': result.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance)); break;
      default: break;
    }
    return result;
  }, [search, sortBy]);

  const sortOptions = [
    { key: 'newest' as const, label: 'Newest' },
    { key: 'price_low' as const, label: 'Price: Low' },
    { key: 'price_high' as const, label: 'Price: High' },
    { key: 'distance' as const, label: 'Nearest' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Explore</Text>
        <View style={[styles.searchWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
          <Ionicons name="search" size={18} color={colors.textTertiary} />
          <TextInput
            style={[styles.searchInput, { color: colors.text }]}
            placeholder="Search items, sellers..."
            placeholderTextColor={colors.textTertiary}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <FlatList
          horizontal
          data={sortOptions}
          keyExtractor={(item) => item.key}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.sortList}
          renderItem={({ item }) => (
            <Pressable
              style={[styles.sortChip, { backgroundColor: sortBy === item.key ? colors.primary : colors.inputBackground, borderColor: sortBy === item.key ? colors.primary : colors.border }]}
              onPress={() => setSortBy(item.key)}
            >
              <Text style={[styles.sortText, { color: sortBy === item.key ? '#FFF' : colors.text }]}>{item.label}</Text>
            </Pressable>
          )}
        />
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ExploreCard item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={48} color={colors.textTertiary} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No results found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingBottom: 4 },
  headerTitle: { fontSize: 26, fontFamily: 'Inter_700Bold', letterSpacing: -0.5, marginBottom: 12 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', height: 44, borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, gap: 8 },
  searchInput: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular' },
  sortList: { paddingVertical: 12, gap: 8 },
  sortChip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, borderWidth: 1 },
  sortText: { fontSize: 12, fontFamily: 'Inter_500Medium' },
  list: { paddingHorizontal: 16, paddingBottom: 100, gap: 12 },
  card: { flexDirection: 'row', borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  cardImage: { width: 110, height: 110 },
  cardContent: { flex: 1, padding: 12, justifyContent: 'center' },
  cardTitle: { fontSize: 14, fontFamily: 'Inter_600SemiBold', marginBottom: 4 },
  cardPrice: { fontSize: 16, fontFamily: 'Inter_700Bold', marginBottom: 6 },
  cardMeta: { flexDirection: 'row', gap: 12, marginBottom: 6 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  sellerRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  avatarSmall: { width: 22, height: 22, borderRadius: 11, justifyContent: 'center', alignItems: 'center' },
  sellerName: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 60, gap: 12 },
  emptyText: { fontSize: 15, fontFamily: 'Inter_500Medium' },
});
