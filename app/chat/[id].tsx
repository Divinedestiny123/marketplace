import { useState, useRef } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, TextInput, Platform, KeyboardAvoidingView, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useTheme } from '@/context/ThemeContext';
import { sampleConversations } from '@/data/mockData';
import type { Message } from '@/data/mockData';
import * as Haptics from 'expo-haptics';

function MessageBubble({ message, colors, isMe }: { message: Message; colors: any; isMe: boolean }) {
  if (message.type === 'offer') {
    return (
      <View style={[styles.offerCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.offerLabel, { color: colors.textSecondary }]}>NEW OFFER RECEIVED</Text>
        <Text style={[styles.offerAmount, { color: colors.text }]}>Offer: ${message.offerAmount?.toFixed(2)}</Text>
        <View style={styles.offerActions}>
          <Pressable style={[styles.offerBtn, { backgroundColor: colors.primary }]}>
            <Text style={styles.offerBtnText}>Accept Offer</Text>
          </Pressable>
          <Pressable style={[styles.offerBtn, { backgroundColor: colors.inputBackground, borderColor: colors.border, borderWidth: 1 }]}>
            <Text style={[styles.offerBtnTextDark, { color: colors.text }]}>Counter</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.bubbleRow, isMe && styles.bubbleRowMe]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isMe ? colors.chatBubbleUser : colors.chatBubbleOther,
            borderBottomRightRadius: isMe ? 4 : 18,
            borderBottomLeftRadius: isMe ? 18 : 4,
          },
        ]}
      >
        <Text style={[styles.bubbleText, { color: isMe ? '#FFF' : colors.text }]}>{message.text}</Text>
      </View>
      <Text style={[styles.bubbleTime, { color: colors.textTertiary, textAlign: isMe ? 'right' : 'left' }]}>{message.timestamp}</Text>
    </View>
  );
}

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const conversation = sampleConversations.find((c) => c.id === id);
  const [messages, setMessages] = useState<Message[]>(conversation?.messages || []);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!inputText.trim()) return;
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const newMsg: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      senderId: 'me',
      timestamp: 'Just now',
      type: 'text',
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
  };

  const sendOffer = () => {
    Alert.prompt ? Alert.prompt('Make an Offer', 'Enter your offer amount', (amount) => {
      if (amount && !isNaN(Number(amount))) {
        const newMsg: Message = {
          id: Date.now().toString(),
          text: `Offer: $${Number(amount).toFixed(2)}`,
          senderId: 'me',
          timestamp: 'Just now',
          type: 'offer',
          offerAmount: Number(amount),
          offerStatus: 'pending',
        };
        setMessages((prev) => [...prev, newMsg]);
      }
    }) : (() => {
      const offerMsg: Message = {
        id: Date.now().toString(),
        text: `Offer: $${((conversation?.productPrice || 100) * 0.9).toFixed(2)}`,
        senderId: 'me',
        timestamp: 'Just now',
        type: 'offer',
        offerAmount: (conversation?.productPrice || 100) * 0.9,
        offerStatus: 'pending',
      };
      setMessages((prev) => [...prev, offerMsg]);
    })();
  };

  if (!conversation) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Chat</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Conversation not found</Text>
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.background }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} keyboardVerticalOffset={0}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8), borderBottomColor: colors.border }]}>
          <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
            <Ionicons name="chevron-back" size={24} color={colors.text} />
          </Pressable>
          <View style={styles.headerInfo}>
            <Text style={[styles.headerName, { color: colors.text }]}>{conversation.sellerName}</Text>
            <Text style={[styles.headerStatus, { color: colors.primary }]}>Online now</Text>
          </View>
          <Pressable style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
            <Ionicons name="ellipsis-vertical" size={20} color={colors.text} />
          </Pressable>
        </View>

        <View style={[styles.productBanner, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
          <Image source={{ uri: conversation.productImage }} style={styles.productBannerImage} contentFit="cover" transition={200} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.productBannerTitle, { color: colors.text }]} numberOfLines={1}>{conversation.productTitle}</Text>
            <Text style={[styles.productBannerPrice, { color: colors.primary }]}>${conversation.productPrice} {conversation.status === 'agreed' ? '(Free Pickup)' : ''}</Text>
          </View>
          {conversation.status === 'active' && (
            <View style={[styles.activeTag, { backgroundColor: colors.primaryLight }]}>
              <Text style={[styles.activeTagText, { color: colors.primary }]}>ACTIVE</Text>
            </View>
          )}
        </View>

        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => (
            <MessageBubble message={item} colors={colors} isMe={item.senderId === 'me'} />
          )}
        />

        <View style={[styles.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 8) }]}>
          <View style={styles.inputActions}>
            <Pressable style={({ pressed }) => [styles.inputActionBtn, { opacity: pressed ? 0.6 : 1 }]} onPress={() => {}}>
              <Ionicons name="happy-outline" size={22} color={colors.textTertiary} />
            </Pressable>
            <Pressable style={({ pressed }) => [styles.inputActionBtn, { opacity: pressed ? 0.6 : 1 }]} onPress={() => {}}>
              <Ionicons name="location-outline" size={22} color={colors.textTertiary} />
            </Pressable>
            <Pressable style={({ pressed }) => [styles.inputActionBtn, { opacity: pressed ? 0.6 : 1 }]} onPress={() => router.push({ pathname: '/order/[id]', params: { id: conversation.id } })}>
              <Ionicons name="pricetag-outline" size={22} color={colors.primary} />
            </Pressable>
          </View>
          <View style={[styles.inputWrap, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
            <TextInput
              style={[styles.inputField, { color: colors.text }]}
              placeholder={`Message ${conversation.sellerName.split(' ')[0]}...`}
              placeholderTextColor={colors.textTertiary}
              value={inputText}
              onChangeText={setInputText}
              multiline
              maxLength={500}
            />
            <Pressable
              style={({ pressed }) => [styles.sendBtn, { backgroundColor: inputText.trim() ? colors.primary : colors.inputBackground, opacity: pressed ? 0.8 : 1 }]}
              onPress={sendMessage}
              disabled={!inputText.trim()}
            >
              <Ionicons name="send" size={16} color={inputText.trim() ? '#FFF' : colors.textTertiary} />
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingBottom: 10, borderBottomWidth: 1 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerInfo: { flex: 1, alignItems: 'center' },
  headerName: { fontSize: 16, fontFamily: 'Inter_600SemiBold' },
  headerStatus: { fontSize: 11, fontFamily: 'Inter_400Regular' },
  headerTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold', flex: 1, textAlign: 'center' },
  productBanner: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 10, borderBottomWidth: 1 },
  productBannerImage: { width: 44, height: 44, borderRadius: 10 },
  productBannerTitle: { fontSize: 13, fontFamily: 'Inter_500Medium', marginBottom: 2 },
  productBannerPrice: { fontSize: 14, fontFamily: 'Inter_700Bold' },
  activeTag: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  activeTagText: { fontSize: 9, fontFamily: 'Inter_700Bold', letterSpacing: 0.5 },
  messagesList: { padding: 16, gap: 4, flexGrow: 1, justifyContent: 'flex-end' },
  bubbleRow: { alignItems: 'flex-start', marginBottom: 4 },
  bubbleRowMe: { alignItems: 'flex-end' },
  bubble: { maxWidth: '78%', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18 },
  bubbleText: { fontSize: 14, fontFamily: 'Inter_400Regular', lineHeight: 20 },
  bubbleTime: { fontSize: 10, fontFamily: 'Inter_400Regular', marginTop: 2, paddingHorizontal: 4 },
  offerCard: { marginVertical: 8, padding: 16, borderRadius: 14, borderWidth: 1, alignItems: 'center' },
  offerLabel: { fontSize: 10, fontFamily: 'Inter_600SemiBold', letterSpacing: 0.5, marginBottom: 6 },
  offerAmount: { fontSize: 22, fontFamily: 'Inter_700Bold', marginBottom: 12 },
  offerActions: { flexDirection: 'row', gap: 10, width: '100%' },
  offerBtn: { flex: 1, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  offerBtnText: { fontSize: 13, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
  offerBtnTextDark: { fontSize: 13, fontFamily: 'Inter_600SemiBold' },
  inputBar: { paddingHorizontal: 12, paddingTop: 8, borderTopWidth: 1 },
  inputActions: { flexDirection: 'row', gap: 2, marginBottom: 6 },
  inputActionBtn: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  inputWrap: { flexDirection: 'row', alignItems: 'flex-end', borderRadius: 22, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 6, gap: 8 },
  inputField: { flex: 1, fontSize: 14, fontFamily: 'Inter_400Regular', maxHeight: 80, paddingVertical: 4 },
  sendBtn: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center' },
  empty: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { fontSize: 16, fontFamily: 'Inter_500Medium' },
});
