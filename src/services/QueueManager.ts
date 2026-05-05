import { Database } from '@nozbe/watermelondb';
import { QueuedTransaction, TxStatus } from '@db/models/QueuedTransaction';
import { buildTransaction } from '@utils/transactionBuilder';
import { KeyManager } from './KeyManager';
import { SequenceManager } from './SequenceManager';

export interface PaymentParams {
  destination: string;
  amount: string;
  assetCode: string;
  memo?: string;
}

export class QueueManager {
  constructor(
    private db: Database,
    private keyManager: KeyManager,
    private sequenceManager: SequenceManager,
  ) {}

  // Enqueue a new payment: build tx, sign offline, persist to SQLite
  async enqueue(params: PaymentParams): Promise<QueuedTransaction> {
    // 1. Get next local sequence number from SequenceManager
    // 2. Build unsigned Stellar transaction via transactionBuilder
    // 3. Sign transaction using KeyManager (secure enclave)
    // 4. Persist signed XDR + metadata to queued_transactions with status='queued'
    // 5. Return the new QueuedTransaction record
    throw new Error('TODO: implement enqueue');
  }

  // Return all transactions ordered by created_at ASC (FIFO)
  async getQueue(): Promise<QueuedTransaction[]> {
    // Query queued_transactions where status IN ('queued', 'syncing') ORDER BY created_at ASC
    throw new Error('TODO: implement getQueue');
  }

  // Mark a transaction with a new status
  async updateStatus(id: string, status: TxStatus, errorMessage?: string): Promise<void> {
    // Find record by id, update status (and optional errorMessage + submittedAt)
    throw new Error('TODO: implement updateStatus');
  }

  // Remove a queued transaction (only allowed when status='queued')
  async cancel(id: string): Promise<void> {
    // Verify status is 'queued', then delete record
    // Re-compact local sequence numbers if needed
    throw new Error('TODO: implement cancel');
  }
}
