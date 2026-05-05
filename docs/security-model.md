# Security Model

## Key Storage

Private keys are generated on-device using `@stellar/stellar-sdk`'s `Keypair.random()` and immediately stored in the platform secure enclave:

- **Android**: Android Keystore (hardware-backed on supported devices)
- **iOS**: iOS Secure Enclave via Keychain

The private key is **never**:
- Stored in SQLite or any plaintext file
- Logged or transmitted
- Returned to the JavaScript layer after initial generation

Only the public key is stored in SQLite for display purposes.

## Signing

All signing operations are performed inside `KeyManager.sign()`. The private key is retrieved from the secure enclave, used to sign the transaction hash, and the reference is immediately discarded. The signed XDR (not the key) is persisted to SQLite.

## Local Database

WatermelonDB uses SQLite with encryption provided by the platform's file-system encryption (Android Full Disk Encryption / iOS Data Protection). No additional application-layer encryption is applied to the database.

## Network

- All Horizon calls use HTTPS.
- No private key material is ever transmitted.
- The app does not send analytics or telemetry by default.

## Threat Model

| Threat | Mitigation |
|---|---|
| Device theft | Secure enclave; keys inaccessible without biometric/PIN |
| SQLite extraction | Platform file encryption; no keys in DB |
| Man-in-the-middle | HTTPS + certificate pinning (TODO) |
| Malicious dependency | Dependency pinning; supply chain review |
