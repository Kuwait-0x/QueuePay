import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { QueuedTransaction, TxStatus } from '@db/models/QueuedTransaction';

interface Props {
  transaction: QueuedTransaction;
  onCancel?: (id: string) => void;
}

const STATUS_LABEL: Record<TxStatus, string> = {
  queued: '⏳ Queued',
  syncing: '🔄 Syncing',
  confirmed: '✅ Confirmed',
  failed: '❌ Failed',
};

// Renders a single transaction row in the queue list
export function TxQueueItem({ transaction, onCancel }: Props) {
  const canCancel = transaction.status === 'queued';

  return (
    <View style={styles.row} accessible accessibilityLabel={`Payment to ${transaction.destination}, ${transaction.amount} ${transaction.assetCode}, ${STATUS_LABEL[transaction.status]}`}>
      <View style={styles.info}>
        <Text style={styles.destination} numberOfLines={1}>{transaction.destination}</Text>
        <Text style={styles.amount}>{transaction.amount} {transaction.assetCode}</Text>
        <Text style={styles.status}>{STATUS_LABEL[transaction.status]}</Text>
        {transaction.errorMessage && <Text style={styles.error}>{transaction.errorMessage}</Text>}
      </View>
      {canCancel && onCancel && (
        <TouchableOpacity
          onPress={() => onCancel(transaction.id)}
          accessibilityRole="button"
          accessibilityLabel="Cancel payment"
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.cancelBtn}>Cancel</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#E5E7EB' },
  info: { flex: 1 },
  destination: { fontSize: 14, fontWeight: '600', color: '#111827' },
  amount: { fontSize: 13, color: '#374151', marginTop: 2 },
  status: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  error: { fontSize: 11, color: '#DC2626', marginTop: 2 },
  cancelBtn: { fontSize: 13, color: '#DC2626', fontWeight: '600' },
});
