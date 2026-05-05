import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useWalletStore } from '@store/walletStore';

// Receive screen: displays public key as QR code for incoming payments
export function ReceiveScreen() {
  const publicKey = useWalletStore((s) => s.publicKey);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Receive Payment</Text>

      {/* TODO: render QR code using react-native-qrcode-svg */}
      <View
        style={styles.qrPlaceholder}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`QR code for address ${publicKey}`}
      >
        <Text style={styles.qrText}>QR Code</Text>
      </View>

      <Text style={styles.addressLabel}>Your Stellar Address</Text>
      <Text
        style={styles.address}
        selectable
        accessibilityRole="text"
        accessibilityLabel={`Stellar address: ${publicKey}`}
      >
        {publicKey ?? '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#F9FAFB' },
  title: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 24 },
  qrPlaceholder: { width: 200, height: 200, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center', borderRadius: 8, marginBottom: 24 },
  qrText: { color: '#9CA3AF' },
  addressLabel: { fontSize: 13, color: '#6B7280', marginBottom: 4 },
  address: { fontSize: 12, color: '#374151', textAlign: 'center', fontFamily: 'monospace' },
});
