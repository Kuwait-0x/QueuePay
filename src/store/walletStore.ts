import { create } from 'zustand';

interface WalletState {
  publicKey: string | null;
  xlmBalance: string | null;
  isInitialized: boolean;

  // Actions
  setPublicKey: (key: string) => void;
  setBalance: (balance: string) => void;
  reset: () => void;
}

// Holds wallet identity and balance state
export const useWalletStore = create<WalletState>((set) => ({
  publicKey: null,
  xlmBalance: null,
  isInitialized: false,

  setPublicKey: (key) => set({ publicKey: key, isInitialized: true }),
  setBalance: (balance) => set({ xlmBalance: balance }),
  reset: () => set({ publicKey: null, xlmBalance: null, isInitialized: false }),
}));
