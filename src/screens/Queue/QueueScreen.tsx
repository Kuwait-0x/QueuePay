import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { OfflineBanner } from '@components/OfflineBanner';
import { TxQueueItem } from '@components/TxQueueItem';
import { useQueue } from '@hooks/useQueue';
import { QueuedTransaction } from '@db/models/QueuedTransaction';

// Queue screen: shows all pending and in-flight transactions in FIFO order
export function QueueScreen() {
  const { transactions, cancel } = useQueue();

  const renderItem = ({ item }: { item: QueuedTransaction }) => (
    <TxQueueItem transaction={item} onCancel={cancel} />
  );

  return (
    <View style={styles.container}>
      <OfflineBanner />
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty} accessibilityRole="text">No queued payments</Text>
        }
        contentContainerStyle={transactions.length === 0 && styles.emptyContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  empty: { textAlign: 'center', color: '#9CA3AF', fontSize: 15 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
