import React from 'react';
import { View, FlatList, Text, StyleSheet } from 'react-native';
import { useQueue } from '@hooks/useQueue';
import { QueuedTransaction } from '@db/models/QueuedTransaction';
import { TxQueueItem } from '@components/TxQueueItem';

// History screen: shows confirmed and failed transactions
export function HistoryScreen() {
  const { transactions } = useQueue();

  // TODO: replace with a dedicated WatermelonDB query for confirmed/failed
  const history = transactions.filter(
    (t) => t.status === 'confirmed' || t.status === 'failed',
  );

  const renderItem = ({ item }: { item: QueuedTransaction }) => (
    <TxQueueItem transaction={item} />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>No transaction history yet</Text>
        }
        contentContainerStyle={history.length === 0 && styles.emptyContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  empty: { textAlign: 'center', color: '#9CA3AF', fontSize: 15 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
