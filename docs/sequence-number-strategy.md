# Sequence Number Strategy

## Problem

Stellar transactions require a strictly incrementing sequence number (`accountSequence + N`). When a user queues multiple payments offline, each must be assigned a unique sequence number before any are submitted.

## Local Sequence Tracking

1. On first app launch (or after any confirmed transaction), `SequenceManager.fetchOnChainSequence()` fetches and caches the account's current sequence number.
2. Each call to `getNextSequence()` increments the local counter and returns it.
3. The sequence number is embedded in the signed XDR at queue time.

## Drift Detection and Reconciliation

Drift occurs when the on-chain sequence advances without QueuePay's knowledge (e.g., another device signed a transaction, or the user was offline for a long time).

On `SyncEngine.sync()`:
1. Fetch current on-chain sequence from Horizon.
2. Compare with the sequence of the first queued transaction.
3. If `firstQueuedSequence !== onChainSequence + 1`, drift is detected.
4. Re-sequence all queued transactions starting from `onChainSequence + 1`.
5. Re-sign each transaction (requires KeyManager access).
6. Update signed XDRs in WatermelonDB before submission.

## Failure Handling

If any transaction in the queue fails submission, the sync stops immediately. Subsequent transactions are left in `queued` state to preserve sequence integrity. The user must resolve the failed transaction before the queue can proceed.
