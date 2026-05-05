import { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useConnectivityStore } from '@store/connectivityStore';

// Subscribes to NetInfo and keeps connectivityStore in sync.
// Also triggers SyncEngine when transitioning from offline → online.
export function useConnectivity() {
  const { isConnected, connectionType, setConnectivity } = useConnectivityStore();

  useEffect(() => {
    // TODO: subscribe to NetInfo.addEventListener
    // On state change: call setConnectivity(state.isConnected, state.type)
    // If transitioning to connected: trigger SyncEngine.sync()
    // Return unsubscribe function
  }, []);

  return { isConnected, connectionType };
}
