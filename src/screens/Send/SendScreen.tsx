import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { OfflineBanner } from '@components/OfflineBanner';
import { useQueue } from '@hooks/useQueue';

// Send screen: compose and queue a payment (works fully offline)
export function SendScreen() {
  const { enqueue } = useQueue();
  const [destination, setDestination] = useState('');
  const [amount, setAmount] = useState('');
  const [assetCode, setAssetCode] = useState('XLM');
  const [memo, setMemo] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSend = async () => {
    // TODO: validate destination (valid Stellar address or federation address)
    // TODO: validate amount (positive number, within balance)
    setIsSubmitting(true);
    try {
      await enqueue({ destination, amount, assetCode, memo: memo || undefined });
      Alert.alert('Queued', 'Payment queued. It will be sent when you\'re online.');
      setDestination(''); setAmount(''); setMemo('');
    } catch (e: any) {
      Alert.alert('Error', e.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <OfflineBanner />
      <View style={styles.form}>
        <Text style={styles.label}>Recipient</Text>
        <TextInput
          style={styles.input}
          value={destination}
          onChangeText={setDestination}
          placeholder="G... or federation address"
          autoCapitalize="none"
          accessibilityLabel="Recipient address"
        />
        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          value={amount}
          onChangeText={setAmount}
          placeholder="0.00"
          keyboardType="decimal-pad"
          accessibilityLabel="Amount"
        />
        {/* TODO: asset picker (XLM / USDC) */}
        <Text style={styles.label}>Memo (optional)</Text>
        <TextInput
          style={styles.input}
          value={memo}
          onChangeText={setMemo}
          placeholder="Add a note"
          accessibilityLabel="Memo"
        />
        <TouchableOpacity
          style={[styles.btn, isSubmitting && styles.btnDisabled]}
          onPress={handleSend}
          disabled={isSubmitting}
          accessibilityRole="button"
          accessibilityLabel="Queue payment"
        >
          <Text style={styles.btnText}>{isSubmitting ? 'Queuing…' : 'Queue Payment'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  form: { padding: 16, gap: 8 },
  label: { fontSize: 13, fontWeight: '600', color: '#374151' },
  input: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 12, fontSize: 15, backgroundColor: '#FFF', minHeight: 44 },
  btn: { backgroundColor: '#2563EB', borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8, minHeight: 44 },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
});
