import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useConnectivityStore } from '@store/connectivityStore';
import { useQueueStore } from '@store/queueStore';

// Small badge showing online/offline status and pending queue count
export function QueueStatusBadge() {
  const isConnected = useConnectivityStore((s) => s.isConnected);
  const pendingCount = useQueueStore(
    (s) => s.transactions.filter((t) => t.status === 'queued' || t.status === 'syncing').length,
  );

  return (
    <View
      style={[styles.badge, isConnected ? styles.online : styles.offline]}
      accessible
      accessibilityLabel={`${isConnected ? 'Online' : 'Offline'}${pendingCount > 0 ? `, ${pendingCount} pending` : ''}`}
    >
      <Text style={styles.dot}>{isConnected ? '🟢' : '🔴'}</Text>
      {pendingCount > 0 && <Text style={styles.count}>{pendingCount}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  online: { backgroundColor: '#D1FAE5' },
  offline: { backgroundColor: '#FEE2E2' },
  dot: { fontSize: 12 },
  count: { marginLeft: 4, fontSize: 12, fontWeight: '700' },
});
