import {
  TransactionBuilder,
  Networks,
  Asset,
  Operation,
  Memo,
  AccountResponse,
} from '@stellar/stellar-sdk';

export interface TxParams {
  sourceAccount: AccountResponse;
  destination: string;
  amount: string;
  assetCode: string;
  sequenceNumber: bigint;
  memo?: string;
}

// Assemble an unsigned Stellar transaction ready for signing
export function buildTransaction(params: TxParams): string {
  // 1. Override account sequence with params.sequenceNumber (offline queue support)
  // 2. Construct TransactionBuilder with source account + network passphrase
  // 3. Add payment operation (XLM or asset)
  // 4. Add memo if provided
  // 5. Set timeout (0 = no expiry for queued txs)
  // 6. Build and return unsigned XDR string
  throw new Error('TODO: implement buildTransaction');
}

// Attach a signature to an existing unsigned XDR
export function attachSignature(unsignedXdr: string, signature: Buffer, publicKey: string): string {
  // 1. Deserialize XDR to Transaction
  // 2. Add signature (DecoratedSignature) to transaction envelope
  // 3. Return signed XDR
  throw new Error('TODO: implement attachSignature');
}
