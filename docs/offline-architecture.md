# Offline Architecture

## Overview

QueuePay is built on a local-first principle: all wallet state lives in an encrypted SQLite database (via WatermelonDB). The Stellar network is treated as a write-only sync target, not a source of truth for the UI.

## Data Flow

```
User action (Send)
  → QueueManager.enqueue()
    → SequenceManager.getNextSequence()   # offline-safe
    → transactionBuilder.buildTransaction()
    → KeyManager.sign()                   # secure enclave
    → WatermelonDB (status=queued)
      → Zustand queueStore (reactive UI)

Connectivity restored
  → SyncEngine.sync()
    → SequenceManager.reconcile()         # drift check
    → HorizonClient.submitTransaction()   # FIFO order
    → WatermelonDB (status=confirmed/failed)
```

## Offline Guarantees

- Payments can be composed and signed with zero network access
- Queue is persisted across app restarts
- Sequence numbers are managed locally and reconciled on sync
- Exchange rates are cached in SQLite with a configurable TTL

## Background Sync

`react-native-background-fetch` triggers `SyncEngine.sync()` periodically even when the app is backgrounded. NetInfo's connectivity change event also triggers an immediate sync when the device comes online.
