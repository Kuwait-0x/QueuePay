import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { OfflineBanner } from '@components/OfflineBanner';
import { QueueStatusBadge } from '@components/QueueStatusBadge';
import { useStellarAccount } from '@hooks/useStellarAccount';
import { useQueue } from '@hooks/useQueue';

// Home screen: shows wallet balance and recent transaction activity
export function HomeScreen() {
  const { account, isLoading, refetch } = useStellarAccount();
  const { transactions } = useQueue();

  // TODO: derive XLM balance from account.balances
  // TODO: show last 5 confirmed transactions from queue

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} />}
    >
      <OfflineBanner />

      <View style={styles.header}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={styles.balance} accessibilityRole="text">
          {/* TODO: render XLM balance */}
          {account ? '— XLM' : isLoading ? 'Loading…' : 'Unavailable'}
        </Text>
        <QueueStatusBadge />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent</Text>
        {/* TODO: render last 5 transactions */}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { alignItems: 'center', paddingVertical: 32, paddingHorizontal: 16 },
  balanceLabel: { fontSize: 14, color: '#6B7280' },
  balance: { fontSize: 36, fontWeight: '700', color: '#111827', marginVertical: 8 },
  section: { paddingHorizontal: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#374151', marginBottom: 8 },
});
