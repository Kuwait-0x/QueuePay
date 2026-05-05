import { QueueManager } from '../src/services/QueueManager';

// Unit tests for QueueManager — Horizon is fully mocked
describe('QueueManager', () => {
  let queueManager: QueueManager;

  beforeEach(() => {
    // TODO: instantiate QueueManager with mocked db, keyManager, sequenceManager
  });

  it('enqueues a payment and persists it with status=queued', async () => {
    // TODO: call queueManager.enqueue({ destination, amount, assetCode })
    // Assert: record exists in db with status='queued'
    // Assert: signedXdr is non-empty
  });

  it('returns transactions in FIFO order', async () => {
    // TODO: enqueue 3 transactions
    // Assert: getQueue() returns them in created_at ASC order
  });

  it('updates transaction status', async () => {
    // TODO: enqueue a tx, then call updateStatus(id, 'confirmed')
    // Assert: record status is 'confirmed'
  });

  it('cancels a queued transaction', async () => {
    // TODO: enqueue a tx, then cancel(id)
    // Assert: record is removed from db
  });

  it('throws when cancelling a non-queued transaction', async () => {
    // TODO: enqueue tx, mark as 'syncing', attempt cancel
    // Assert: throws error
  });
});
