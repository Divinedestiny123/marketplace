import { View, Text, StyleSheet, Pressable, FlatList, Platform, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { useFavorites } from '@/context/FavoritesContext';
import { products } from '@/data/mockData';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');
const CARD_GAP = 12;
const HORIZONTAL_PAD = 16;
const CARD_WIDTH = (width - HORIZONTAL_PAD * 2 - CARD_GAP) / 2;

export default function FavoritesScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { favorites, toggleFavorite } = useFavorites();

  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Favorites</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={favoriteProducts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={favoriteProducts.length > 1 ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.card, { backgroundColor: colors.card, opacity: pressed ? 0.92 : 1 }]}
            onPress={() => router.push({ pathname: '/product/[id]', params: { id: item.id } })}
          >
            <View style={styles.imageWrap}>
              <Image source={{ uri: item.image }} style={styles.cardImage} contentFit="cover" transition={200} />
              <Pressable
                style={[styles.heartBtn, { backgroundColor: colors.card }]}
                onPress={(e) => {
                  e.stopPropagation?.();
                  if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  toggleFavorite(item.id);
                }}
              >
                <Ionicons name="heart" size={18} color={colors.danger} />
              </Pressable>
            </View>
            <View style={styles.cardInfo}>
              <Text style={[styles.cardTitle, { color: colors.text }]} numberOfLines={1}>{item.title}</Text>
              <Text style={[styles.cardPrice, { color: colors.primary }]}>${item.price}</Text>
              <View style={styles.distRow}>
                <Ionicons name="location-outline" size={12} color={colors.textTertiary} />
                <Text style={[styles.distText, { color: colors.textTertiary }]}>{item.distance}</Text>
              </View>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="heart-outline" size={56} color={colors.textTertiary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No favorites yet</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Tap the heart icon on any product to save it here</Text>
            <Pressable style={[styles.browseBtn, { backgroundColor: colors.primary }]} onPress={() => router.back()}>
              <Text style={styles.browseBtnText}>Browse Deals</Text>
            </Pressable>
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
  grid: { paddingHorizontal: HORIZONTAL_PAD, paddingBottom: 40 },
  columnWrapper: { gap: CARD_GAP, marginBottom: CARD_GAP },
  card: { width: CARD_WIDTH, borderRadius: 14, overflow: 'hidden' },
  imageWrap: { width: '100%', aspectRatio: 1, position: 'relative' },
  cardImage: { width: '100%', height: '100%', borderRadius: 14 },
  heartBtn: { position: 'absolute', top: 8, right: 8, width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 1 }, shadowRadius: 2, elevation: 2 },
  cardInfo: { paddingVertical: 8 },
  cardTitle: { fontSize: 13, fontFamily: 'Inter_500Medium', marginBottom: 2 },
  cardPrice: { fontSize: 15, fontFamily: 'Inter_700Bold' },
  distRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 3 },
  distText: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  empty: { alignItems: 'center', justifyContent: 'center', paddingTop: 80, gap: 10, paddingHorizontal: 40 },
  emptyTitle: { fontSize: 20, fontFamily: 'Inter_600SemiBold' },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular', textAlign: 'center', lineHeight: 20 },
  browseBtn: { paddingHorizontal: 28, paddingVertical: 12, borderRadius: 12, marginTop: 8 },
  browseBtnText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
});
