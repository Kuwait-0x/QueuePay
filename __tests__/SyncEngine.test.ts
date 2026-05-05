import { SyncEngine } from '../src/services/SyncEngine';

// Integration test: full offline-queue → sync flow with mocked Horizon
describe('SyncEngine', () => {
  it('submits queued transactions in FIFO order when sync() is called', async () => {
    // TODO: enqueue 3 transactions while "offline"
    // Call syncEngine.sync()
    // Assert: HorizonClient.submitTransaction called 3 times in order
    // Assert: all transactions marked 'confirmed'
  });

  it('stops queue on first submission failure to preserve sequence integrity', async () => {
    // TODO: enqueue 3 transactions
    // Mock Horizon to fail on tx #2
    // Call sync()
    // Assert: tx #1 confirmed, tx #2 failed, tx #3 still 'queued'
  });

  it('re-sequences transactions when on-chain sequence has drifted', async () => {
    // TODO: enqueue 2 txs with sequences 101, 102
    // Mock Horizon to return on-chain sequence = 105
    // Call sync()
    // Assert: submitted XDRs have sequences 106, 107
  });

  it('is idempotent — concurrent sync() calls do not double-submit', async () => {
    // TODO: call sync() twice concurrently
    // Assert: submitTransaction called exactly once per tx
  });
});
