import { HorizonClient } from './HorizonClient';

// Manages Stellar sequence numbers for offline queuing.
// Stellar requires each transaction to have sequenceNumber = accountSequence + 1.
// When offline, we increment a local counter. On sync, we reconcile with on-chain state.
export class SequenceManager {
  private localSequence: bigint | null = null;

  constructor(private horizonClient: HorizonClient) {}

  // Fetch and cache the current on-chain sequence number
  async fetchOnChainSequence(publicKey: string): Promise<bigint> {
    // Call horizonClient.loadAccount(publicKey)
    // Cache result in localSequence
    // Return sequence as bigint
    throw new Error('TODO: implement fetchOnChainSequence');
  }

  // Return next sequence number for a new queued transaction (offline-safe)
  getNextSequence(): bigint {
    // If localSequence is null, throw — must fetchOnChainSequence at least once
    // Increment localSequence and return it
    throw new Error('TODO: implement getNextSequence');
  }

  // Re-sequence all pending transactions after detecting on-chain drift
  async reconcile(publicKey: string, pendingXdrs: string[]): Promise<string[]> {
    // 1. Fetch fresh on-chain sequence
    // 2. For each pending XDR in FIFO order, rebuild with corrected sequence
    // 3. Re-sign each transaction via KeyManager
    // 4. Return updated XDR list
    throw new Error('TODO: implement reconcile');
  }

  reset(): void {
    this.localSequence = null;
  }
}
