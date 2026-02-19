import { View, Text, StyleSheet, Pressable, ScrollView, Platform, Dimensions } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { useFavorites } from '@/context/FavoritesContext';
import { products } from '@/data/mockData';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const insets = useSafeAreaInsets();
  const product = products.find((p) => p.id === id);
  const liked = id ? isFavorite(id) : false;

  if (!product) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
        </View>
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Product not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.headerBtn, { backgroundColor: colors.card, opacity: pressed ? 0.8 : 1 }]}>
          <Ionicons name="chevron-back" size={22} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Product Details</Text>
        <Pressable
          style={({ pressed }) => [styles.headerBtn, { backgroundColor: colors.card, opacity: pressed ? 0.8 : 1 }]}
          onPress={() => {
            if (id) {
              if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              toggleFavorite(id);
            }
          }}
        >
          <Ionicons name={liked ? 'heart' : 'heart-outline'} size={22} color={liked ? colors.danger : colors.text} />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 0) + 100 }}>
        <Image source={{ uri: product.image }} style={styles.heroImage} contentFit="cover" transition={300} />

        <View style={styles.content}>
          <View style={styles.priceRow}>
            <Text style={[styles.price, { color: colors.text }]}>${product.price.toFixed(2)}</Text>
            {product.isNegotiable && (
              <View style={[styles.negBadge, { backgroundColor: colors.primaryLight }]}>
                <Text style={[styles.negText, { color: colors.primary }]}>NEGOTIABLE</Text>
              </View>
            )}
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{product.title}</Text>

          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={14} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{product.location}</Text>
            <Text style={[styles.metaDot, { color: colors.textTertiary }]}>  </Text>
            <Ionicons name="time-outline" size={14} color={colors.textTertiary} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{product.postedDate}</Text>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <Text style={[styles.sectionTitle, { color: colors.text }]}>SELLER INFORMATION</Text>
          <Pressable style={[styles.sellerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.sellerAvatar, { backgroundColor: colors.primaryLight }]}>
              <Ionicons name="person" size={22} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.sellerNameRow}>
                <Text style={[styles.sellerName, { color: colors.text }]}>{product.seller.name}</Text>
                {product.seller.verified && <Ionicons name="checkmark-circle" size={16} color={colors.primary} />}
              </View>
              <Text style={[styles.sellerMeta, { color: colors.textSecondary }]}>
                {product.seller.totalSales} sales  |  Joined {product.seller.joinedDate}
              </Text>
            </View>
            <Pressable style={[styles.viewStoreBtn, { borderColor: colors.border }]}>
              <Text style={[styles.viewStoreText, { color: colors.primary }]}>View Store</Text>
            </Pressable>
          </Pressable>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Description</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>{product.description}</Text>

          <View style={styles.detailsGrid}>
            <View style={[styles.detailItem, { backgroundColor: colors.inputBackground }]}>
              <Text style={[styles.detailLabel, { color: colors.textTertiary }]}>Condition</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{product.condition}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: colors.inputBackground }]}>
              <Text style={[styles.detailLabel, { color: colors.textTertiary }]}>Category</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{product.category}</Text>
            </View>
            <View style={[styles.detailItem, { backgroundColor: colors.inputBackground }]}>
              <Text style={[styles.detailLabel, { color: colors.textTertiary }]}>Distance</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{product.distance}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <Text style={[styles.sectionTitle, { color: colors.text }]}>Location</Text>
          <View style={[styles.mapPlaceholder, { backgroundColor: colors.inputBackground, borderColor: colors.border }]}>
            <Ionicons name="map-outline" size={32} color={colors.textTertiary} />
            <Text style={[styles.mapText, { color: colors.textSecondary }]}>{product.location}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 16) }]}>
        <Pressable
          style={({ pressed }) => [styles.messageBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 }]}
          onPress={() => router.push({ pathname: '/chat/[id]', params: { id: 'c1' } })}
        >
          <Ionicons name="chatbubble-outline" size={18} color="#FFF" />
          <Text style={styles.messageBtnText}>Message Seller to Negotiate</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 8 },
  headerBtn: { width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 },
  headerTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
  heroImage: { width: width, height: width * 0.85 },
  content: { paddingHorizontal: 16, paddingTop: 16 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  price: { fontSize: 28, fontFamily: 'Inter_700Bold' },
  negBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  negText: { fontSize: 10, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  title: { fontSize: 18, fontFamily: 'Inter_600SemiBold', marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 },
  metaText: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  metaDot: { fontSize: 13 },
  divider: { height: 1, marginVertical: 16 },
  sectionTitle: { fontSize: 12, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, marginBottom: 10 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 14, borderWidth: 1, gap: 12 },
  sellerAvatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  sellerNameRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 2 },
  sellerName: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  sellerMeta: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  viewStoreBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, borderWidth: 1 },
  viewStoreText: { fontSize: 12, fontFamily: 'Inter_500Medium' },
  description: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 22, marginBottom: 16 },
  detailsGrid: { flexDirection: 'row', gap: 10 },
  detailItem: { flex: 1, padding: 12, borderRadius: 10, alignItems: 'center' },
  detailLabel: { fontSize: 11, fontFamily: 'Inter_500Medium', marginBottom: 4 },
  detailValue: { fontSize: 13, fontFamily: 'Inter_600SemiBold', textTransform: 'capitalize' },
  mapPlaceholder: { height: 120, borderRadius: 14, borderWidth: 1, justifyContent: 'center', alignItems: 'center', gap: 8 },
  mapText: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1 },
  messageBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, height: 52, borderRadius: 14 },
  messageBtnText: { fontSize: 15, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, fontFamily: 'Inter_500Medium' },
});
