import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, FlatList, Platform, Alert, TextInput, Modal, ScrollView, KeyboardAvoidingView } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'paypal' | 'bank';
  label: string;
  last4: string;
  isDefault: boolean;
  expiry?: string;
  holderName?: string;
}

const PAYMENT_KEY = '@localmarket_payments';

const typeIcons: Record<string, string> = {
  credit: 'card',
  debit: 'card-outline',
  paypal: 'logo-paypal',
  bank: 'business-outline',
};

export default function PaymentMethodsScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [methods, setMethods] = useState<PaymentMethod[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [holderName, setHolderName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cardType, setCardType] = useState<'credit' | 'debit'>('credit');

  useEffect(() => {
    AsyncStorage.getItem(PAYMENT_KEY).then((stored) => {
      if (stored) {
        setMethods(JSON.parse(stored));
      } else {
        const defaults: PaymentMethod[] = [
          { id: 'pm1', type: 'credit', label: 'Visa', last4: '4242', isDefault: true, expiry: '12/26', holderName: 'Alex Johnson' },
        ];
        setMethods(defaults);
        AsyncStorage.setItem(PAYMENT_KEY, JSON.stringify(defaults));
      }
    });
  }, []);

  const saveMethods = (updated: PaymentMethod[]) => {
    setMethods(updated);
    AsyncStorage.setItem(PAYMENT_KEY, JSON.stringify(updated));
  };

  const handleSetDefault = (id: string) => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const updated = methods.map((m) => ({ ...m, isDefault: m.id === id }));
    saveMethods(updated);
  };

  const handleDelete = (id: string) => {
    Alert.alert('Remove Payment Method', 'Are you sure you want to remove this payment method?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove', style: 'destructive', onPress: () => {
          const updated = methods.filter((m) => m.id !== id);
          if (updated.length > 0 && !updated.some((m) => m.isDefault)) {
            updated[0].isDefault = true;
          }
          saveMethods(updated);
        },
      },
    ]);
  };

  const handleAdd = () => {
    if (!cardNumber.trim() || cardNumber.length < 4) {
      Alert.alert('Invalid', 'Please enter a valid card number.');
      return;
    }
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const newMethod: PaymentMethod = {
      id: Date.now().toString(),
      type: cardType,
      label: cardType === 'credit' ? 'Credit Card' : 'Debit Card',
      last4: cardNumber.slice(-4),
      isDefault: methods.length === 0,
      expiry: expiry || '01/28',
      holderName: holderName || 'Card Holder',
    };

    if (editingId) {
      const updated = methods.map((m) => (m.id === editingId ? { ...newMethod, id: editingId, isDefault: m.isDefault } : m));
      saveMethods(updated);
    } else {
      saveMethods([...methods, newMethod]);
    }
    resetForm();
  };

  const handleEdit = (method: PaymentMethod) => {
    setEditingId(method.id);
    setCardNumber('**** **** **** ' + method.last4);
    setHolderName(method.holderName || '');
    setExpiry(method.expiry || '');
    setCardType(method.type === 'debit' ? 'debit' : 'credit');
    setShowAddModal(true);
  };

  const resetForm = () => {
    setShowAddModal(false);
    setEditingId(null);
    setCardNumber('');
    setHolderName('');
    setExpiry('');
    setCardType('credit');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + (Platform.OS === 'web' ? 67 : 8) }]}>
        <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.backBtn, { opacity: pressed ? 0.6 : 1 }]}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Payment Methods</Text>
        <Pressable onPress={() => setShowAddModal(true)} style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, paddingHorizontal: 8 }]}>
          <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
        </Pressable>
      </View>

      <FlatList
        data={methods}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.methodCard, { backgroundColor: colors.card, borderColor: item.isDefault ? colors.primary : colors.border }]}>
            <View style={styles.methodTop}>
              <View style={[styles.methodIcon, { backgroundColor: colors.primaryLight }]}>
                <Ionicons name={typeIcons[item.type] as any} size={22} color={colors.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.methodLabel, { color: colors.text }]}>{item.label}</Text>
                <Text style={[styles.methodLast4, { color: colors.textSecondary }]}>**** **** **** {item.last4}</Text>
              </View>
              {item.isDefault && (
                <View style={[styles.defaultBadge, { backgroundColor: colors.primaryLight }]}>
                  <Text style={[styles.defaultText, { color: colors.primary }]}>Default</Text>
                </View>
              )}
            </View>
            <View style={styles.methodMeta}>
              {item.holderName && <Text style={[styles.metaText, { color: colors.textTertiary }]}>{item.holderName}</Text>}
              {item.expiry && <Text style={[styles.metaText, { color: colors.textTertiary }]}>Exp: {item.expiry}</Text>}
            </View>
            <View style={styles.methodActions}>
              {!item.isDefault && (
                <Pressable style={[styles.methodActionBtn, { backgroundColor: colors.primaryLight }]} onPress={() => handleSetDefault(item.id)}>
                  <Text style={[styles.methodActionText, { color: colors.primary }]}>Set Default</Text>
                </Pressable>
              )}
              <Pressable style={[styles.methodActionBtn, { backgroundColor: colors.inputBackground }]} onPress={() => handleEdit(item)}>
                <Ionicons name="pencil-outline" size={14} color={colors.text} />
                <Text style={[styles.methodActionText, { color: colors.text }]}>Edit</Text>
              </Pressable>
              <Pressable style={[styles.methodActionBtn, { backgroundColor: colors.dangerLight }]} onPress={() => handleDelete(item.id)}>
                <Ionicons name="trash-outline" size={14} color={colors.danger} />
                <Text style={[styles.methodActionText, { color: colors.danger }]}>Remove</Text>
              </Pressable>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="card-outline" size={48} color={colors.textTertiary} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>No payment methods</Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>Add a card to get started</Text>
          </View>
        }
      />

      <Modal visible={showAddModal} animationType="slide" transparent onRequestClose={resetForm}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { backgroundColor: colors.background, paddingBottom: insets.bottom + (Platform.OS === 'web' ? 34 : 16) }]}>
              <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
                <Pressable onPress={resetForm}><Ionicons name="close" size={24} color={colors.text} /></Pressable>
                <Text style={[styles.modalTitle, { color: colors.text }]}>{editingId ? 'Edit Card' : 'Add Card'}</Text>
                <Pressable onPress={handleAdd}><Ionicons name="checkmark" size={24} color={colors.primary} /></Pressable>
              </View>
              <ScrollView contentContainerStyle={styles.formContent} keyboardShouldPersistTaps="handled">
                <View style={styles.typeRow}>
                  {(['credit', 'debit'] as const).map((t) => (
                    <Pressable key={t} style={[styles.typeChip, { backgroundColor: cardType === t ? colors.primary : colors.inputBackground, borderColor: cardType === t ? colors.primary : colors.border }]} onPress={() => setCardType(t)}>
                      <Text style={[styles.typeChipText, { color: cardType === t ? '#FFF' : colors.text }]}>{t === 'credit' ? 'Credit' : 'Debit'}</Text>
                    </Pressable>
                  ))}
                </View>
                <Text style={[styles.formLabel, { color: colors.text }]}>Card Number</Text>
                <View style={[styles.formInput, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                  <TextInput style={[styles.formInputText, { color: colors.text }]} value={cardNumber} onChangeText={setCardNumber} placeholder="0000 0000 0000 0000" placeholderTextColor={colors.textTertiary} keyboardType="numeric" maxLength={19} />
                </View>
                <Text style={[styles.formLabel, { color: colors.text }]}>Cardholder Name</Text>
                <View style={[styles.formInput, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                  <TextInput style={[styles.formInputText, { color: colors.text }]} value={holderName} onChangeText={setHolderName} placeholder="John Doe" placeholderTextColor={colors.textTertiary} />
                </View>
                <Text style={[styles.formLabel, { color: colors.text }]}>Expiry Date</Text>
                <View style={[styles.formInput, { backgroundColor: colors.inputBackground, borderColor: colors.inputBorder }]}>
                  <TextInput style={[styles.formInputText, { color: colors.text }]} value={expiry} onChangeText={setExpiry} placeholder="MM/YY" placeholderTextColor={colors.textTertiary} keyboardType="numeric" maxLength={5} />
                </View>
                <Pressable style={({ pressed }) => [styles.addBtn, { backgroundColor: colors.primary, opacity: pressed ? 0.9 : 1 }]} onPress={handleAdd}>
                  <Text style={styles.addBtnText}>{editingId ? 'Save Changes' : 'Add Card'}</Text>
                </Pressable>
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingBottom: 12 },
  backBtn: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 17, fontFamily: 'Inter_600SemiBold', textAlign: 'center' },
  list: { paddingHorizontal: 16, paddingBottom: 40, gap: 12 },
  methodCard: { padding: 16, borderRadius: 14, borderWidth: 1.5 },
  methodTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  methodIcon: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  methodLabel: { fontSize: 15, fontFamily: 'Inter_600SemiBold' },
  methodLast4: { fontSize: 13, fontFamily: 'Inter_400Regular' },
  defaultBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  defaultText: { fontSize: 11, fontFamily: 'Inter_600SemiBold' },
  methodMeta: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  metaText: { fontSize: 12, fontFamily: 'Inter_400Regular' },
  methodActions: { flexDirection: 'row', gap: 8 },
  methodActionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 8, borderRadius: 8 },
  methodActionText: { fontSize: 12, fontFamily: 'Inter_500Medium' },
  empty: { alignItems: 'center', paddingTop: 80, gap: 8 },
  emptyTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold' },
  emptyText: { fontSize: 14, fontFamily: 'Inter_400Regular' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '80%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1 },
  modalTitle: { fontSize: 17, fontFamily: 'Inter_600SemiBold' },
  formContent: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  typeChip: { flex: 1, paddingVertical: 10, borderRadius: 10, borderWidth: 1, alignItems: 'center' },
  typeChipText: { fontSize: 14, fontFamily: 'Inter_500Medium' },
  formLabel: { fontSize: 14, fontFamily: 'Inter_500Medium', marginBottom: 8 },
  formInput: { height: 50, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, marginBottom: 16, justifyContent: 'center' },
  formInputText: { fontSize: 15, fontFamily: 'Inter_400Regular' },
  addBtn: { height: 52, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 8 },
  addBtnText: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: '#FFF' },
});
