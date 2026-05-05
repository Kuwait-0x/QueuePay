import { Server, AccountResponse } from '@stellar/stellar-sdk';

export interface SubmitResult {
  success: boolean;
  hash?: string;
  errorCode?: string;
  errorMessage?: string;
}

// Thin adapter over Stellar Horizon REST API.
// All calls are online-only; callers must check connectivity first.
export class HorizonClient {
  private server: Server;

  constructor(horizonUrl: string) {
    this.server = new Server(horizonUrl);
  }

  // Load account details (sequence number, balances)
  async loadAccount(publicKey: string): Promise<AccountResponse> {
    // return this.server.loadAccount(publicKey)
    throw new Error('TODO: implement loadAccount');
  }

  // Submit a signed transaction XDR to Horizon
  async submitTransaction(signedXdr: string): Promise<SubmitResult> {
    // 1. Deserialize XDR into TransactionEnvelope
    // 2. Call this.server.submitTransaction(tx)
    // 3. Map response to SubmitResult
    // 4. On Horizon error, extract result_codes and map to SubmitResult
    throw new Error('TODO: implement submitTransaction');
  }

  // Fetch current XLM/USD and XLM/<localCurrency> rates from Horizon or external oracle
  async fetchRates(quoteCurrencies: string[]): Promise<Record<string, number>> {
    // Query Horizon order book or StellarTerm API for each quote currency
    // Return map of { USD: 0.12, KES: 15.4, ... }
    throw new Error('TODO: implement fetchRates');
  }
}
