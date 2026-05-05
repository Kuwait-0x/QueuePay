import { create } from 'zustand';
import { QueuedTransaction, TxStatus } from '@db/models/QueuedTransaction';

interface QueueState {
  transactions: QueuedTransaction[];
  isSyncing: boolean;

  // Actions
  setTransactions: (txs: QueuedTransaction[]) => void;
  updateTxStatus: (id: string, status: TxStatus) => void;
  setIsSyncing: (syncing: boolean) => void;
}

// Mirrors the SQLite queue in memory for reactive UI updates
export const useQueueStore = create<QueueState>((set) => ({
  transactions: [],
  isSyncing: false,

  setTransactions: (txs) => set({ transactions: txs }),

  updateTxStatus: (id, status) =>
    set((state) => ({
      transactions: state.transactions.map((tx) =>
        tx.id === id ? { ...tx, status } as QueuedTransaction : tx,
      ),
    })),

  setIsSyncing: (syncing) => set({ isSyncing: syncing }),
}));
