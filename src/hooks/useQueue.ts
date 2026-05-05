import { useEffect, useCallback } from 'react';
import { useQueueStore } from '@store/queueStore';

// Provides queue state and enqueue/cancel actions to UI components
export function useQueue() {
  const { transactions, isSyncing, setTransactions } = useQueueStore();

  useEffect(() => {
    // TODO: subscribe to WatermelonDB queued_transactions collection
    // On change: call setTransactions(updatedList)
    // Return unsubscribe function
  }, []);

  const enqueue = useCallback(async (params: {
    destination: string;
    amount: string;
    assetCode: string;
    memo?: string;
  }) => {
    // TODO: call QueueManager.enqueue(params)
    // WatermelonDB subscription above will auto-update store
  }, []);

  const cancel = useCallback(async (id: string) => {
    // TODO: call QueueManager.cancel(id)
  }, []);

  return { transactions, isSyncing, enqueue, cancel };
}
