// Handles offline sequence number arithmetic for queued transactions.
// Stellar requires sequenceNumber = accountSequence + N for the Nth queued tx.

// Given the last confirmed on-chain sequence and a list of pending tx XDRs,
// return the corrected sequence numbers in submission order.
export function resolveSequences(
  onChainSequence: bigint,
  pendingCount: number,
): bigint[] {
  // Return [onChainSequence + 1n, onChainSequence + 2n, ..., onChainSequence + BigInt(pendingCount)]
  throw new Error('TODO: implement resolveSequences');
}

// Extract the sequence number embedded in a signed XDR
export function extractSequenceFromXdr(signedXdr: string): bigint {
  // Deserialize XDR, return transaction.sequence as bigint
  throw new Error('TODO: implement extractSequenceFromXdr');
}

// Determine if queued transactions need re-sequencing after coming back online
export function hasSequenceDrift(
  onChainSequence: bigint,
  firstQueuedSequence: bigint,
): boolean {
  // Return true if firstQueuedSequence !== onChainSequence + 1n
  return firstQueuedSequence !== onChainSequence + 1n;
}
