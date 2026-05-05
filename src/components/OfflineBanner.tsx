import React from 'react';
import { View, Text, StyleSheet, AccessibilityInfo } from 'react-native';
import { useConnectivityStore } from '@store/connectivityStore';

// Displays a persistent banner when the app is in offline mode
export function OfflineBanner() {
  const isConnected = useConnectivityStore((s) => s.isConnected);

  if (isConnected) return null;

  return (
    <View
      style={styles.banner}
      accessible
      accessibilityRole="alert"
      accessibilityLabel="You are offline. Payments will be queued."
    >
      <Text style={styles.text}>📴 Offline — payments will be queued</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#B45309',
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  text: { color: '#FFF', fontSize: 13, fontWeight: '600' },
});
