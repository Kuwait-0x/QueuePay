import { SequenceManager } from '../src/services/SequenceManager';
import { resolveSequences, hasSequenceDrift } from '../src/utils/sequenceResolver';

describe('SequenceManager', () => {
  it('returns incrementing sequence numbers for queued transactions', async () => {
    // TODO: mock HorizonClient.loadAccount returning sequence=100n
    // Call getNextSequence() three times
    // Assert: returns 101n, 102n, 103n
  });

  it('throws if getNextSequence called before fetchOnChainSequence', () => {
    // TODO: instantiate fresh SequenceManager, call getNextSequence without fetching
    // Assert: throws
  });

  it('reconciles sequence drift after coming back online', async () => {
    // TODO: queue 3 txs with sequences 101, 102, 103
    // Simulate on-chain sequence advancing to 105 (another signer acted)
    // Call reconcile() — assert returned XDRs have sequences 106, 107, 108
  });
});

describe('sequenceResolver utils', () => {
  it('resolveSequences returns correct FIFO sequence array', () => {
    const result = resolveSequences(100n, 3);
    // TODO: assert result equals [101n, 102n, 103n]
  });

  it('hasSequenceDrift detects drift correctly', () => {
    // TODO: assert hasSequenceDrift(100n, 102n) === true
    // TODO: assert hasSequenceDrift(100n, 101n) === false
  });
});
