import * as Keychain from 'react-native-keychain';

const KEY_SERVICE = 'queuepay_stellar_keypair';

// Wraps Android Keystore / iOS Secure Enclave for key operations.
// Private key is never stored in SQLite or returned to JS layer.
export class KeyManager {
  // Generate a new Stellar keypair and store private key in secure enclave
  async generateKeypair(): Promise<{ publicKey: string }> {
    // 1. Generate keypair using @stellar/stellar-sdk Keypair.random()
    // 2. Store secret key in Keychain under KEY_SERVICE
    // 3. Return only publicKey — secret never leaves this function
    throw new Error('TODO: implement generateKeypair');
  }

  // Sign a Stellar transaction hash; private key stays in secure storage
  async sign(transactionHash: Buffer): Promise<Buffer> {
    // 1. Retrieve secret key from Keychain
    // 2. Sign hash using Keypair.sign()
    // 3. Zero out secret key reference
    // 4. Return signature buffer
    throw new Error('TODO: implement sign');
  }

  // Return stored public key (safe to expose)
  async getPublicKey(): Promise<string> {
    // Retrieve credentials from Keychain, return username (public key)
    throw new Error('TODO: implement getPublicKey');
  }

  // Wipe keypair from secure storage (account reset)
  async deleteKeypair(): Promise<void> {
    await Keychain.resetGenericPassword({ service: KEY_SERVICE });
  }

  async hasKeypair(): Promise<boolean> {
    const creds = await Keychain.getGenericPassword({ service: KEY_SERVICE });
    return creds !== false;
  }
}
