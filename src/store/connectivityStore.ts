import { create } from 'zustand';

type ConnectionType = 'wifi' | 'cellular' | 'none' | 'unknown';

interface ConnectivityState {
  isConnected: boolean;
  connectionType: ConnectionType;

  // Actions
  setConnectivity: (isConnected: boolean, type: ConnectionType) => void;
}

// Tracks real-time network connectivity for offline/online UI and sync gating
export const useConnectivityStore = create<ConnectivityState>((set) => ({
  isConnected: false,
  connectionType: 'unknown',

  setConnectivity: (isConnected, connectionType) =>
    set({ isConnected, connectionType }),
}));
