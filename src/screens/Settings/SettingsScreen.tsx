import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useWalletStore } from '@store/walletStore';

// Settings screen: network config, key management, display preferences
export function SettingsScreen() {
  const { publicKey, reset } = useWalletStore();

  const handleResetWallet = () => {
    Alert.alert(
      'Reset Wallet',
      'This will delete your keys and all queued transactions. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            // TODO: call KeyManager.deleteKeypair()
            // TODO: clear WatermelonDB
            reset();
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <Text style={styles.label}>Public Key</Text>
        <Text style={styles.value} selectable numberOfLines={1}>{publicKey ?? '—'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Network</Text>
        {/* TODO: network selector (testnet / mainnet) */}
        {/* TODO: custom Horizon URL input */}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        {/* TODO: local currency selector */}
        {/* TODO: low-bandwidth mode toggle */}
      </View>

      <TouchableOpacity
        style={styles.dangerBtn}
        onPress={handleResetWallet}
        accessibilityRole="button"
        accessibilityLabel="Reset wallet"
      >
        <Text style={styles.dangerText}>Reset Wallet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', padding: 16 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#6B7280', textTransform: 'uppercase', marginBottom: 8 },
  label: { fontSize: 13, color: '#374151' },
  value: { fontSize: 12, color: '#111827', fontFamily: 'monospace', marginTop: 2 },
  dangerBtn: { marginTop: 'auto', padding: 14, borderRadius: 8, borderWidth: 1, borderColor: '#DC2626', alignItems: 'center', minHeight: 44 },
  dangerText: { color: '#DC2626', fontWeight: '700' },
});
