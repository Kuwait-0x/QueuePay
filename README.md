
📶 QueuePay

> **Offline-first Stellar payments wallet — queue transactions when there's no signal, sync automatically when connectivity returns.**

[![Build Status](https://img.shields.io/github/actions/workflow/status/stellar-oss/queuepay/ci.yml?branch=main&style=flat-square&logo=github)](https://github.com/stellar-oss/queuepay/actions)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue?style=flat-square)](LICENSE)
[![Version](https://img.shields.io/github/v/release/stellar-oss/queuepay?style=flat-square)](https://github.com/stellar-oss/queuepay/releases)
[![React Native](https://img.shields.io/badge/React%20Native-0.74-61DAFB?style=flat-square&logo=react)](https://reactnative.dev)
[![Platforms](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS-lightgrey?style=flat-square)](https://reactnative.dev)
[![Coverage](https://img.shields.io/codecov/c/github/stellar-oss/queuepay?style=flat-square)](https://codecov.io/gh/stellar-oss/queuepay)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)
[![Status: Beta](https://img.shields.io/badge/Status-Beta-orange?style=flat-square)]()

---

## 📖 Overview

**QueuePay** is an offline-first Stellar payments wallet built for environments where internet connectivity is intermittent, unreliable, or expensive — a daily reality for hundreds of millions of people across rural Africa, Southeast Asia, and Latin America. Users compose and authorize payments at any time; QueuePay cryptographically signs and locally queues them, then automatically submits them to the Stellar network the moment connectivity is restored.

QueuePay solves the fundamental UX breakdown that occurs when web3 wallets fail silently or error out during poor connectivity. Transactions are never lost, always auditable, and submitted in the exact order they were created — with full feedback when each one confirms.

---

## ✨ Key Features

- 📴 **True Offline Signing** — Compose, review, and cryptographically sign transactions with zero connectivity required
- 🔁 **Automatic Queue Sync** — Background sync engine submits queued transactions the instant connectivity is detected
- 📋 **Ordered Queue** — FIFO transaction queue with per-payment status tracking (queued / syncing / confirmed / failed)
- 🔔 **Confirmation Notifications** — Push notifications and in-app alerts when queued payments confirm on-chain
- 🔐 **Secure Key Storage** — Private keys stored in device secure enclave (Android Keystore / iOS Secure Enclave), never in plaintext
- 💾 **Local-First Architecture** — All wallet state lives in encrypted local SQLite; Stellar network is write-only for queued transactions
- 🌍 **Multi-Currency Display** — Show XLM, USDC, and local currency equivalents using cached exchange rates
- ⚡ **Low Bandwidth Mode** — Optimized Horizon calls; minimal data footprint for metered connections
- 🔄 **Conflict Resolution** — Sequence number management ensures queued transactions submit correctly even after long offline periods

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Mobile Framework | React Native 0.74 · TypeScript |
| Navigation | React Navigation 7 |
| Local Database | WatermelonDB (SQLite) |
| State Management | Zustand · React Query |
| Secure Storage | `react-native-keychain` (Keystore / Secure Enclave) |
| Background Sync | `react-native-background-fetch` |
| Push Notifications | Firebase Cloud Messaging (FCM) · APNs |
| Stellar Integration | `@stellar/stellar-sdk` · Horizon |
| Connectivity Detection | `@react-native-community/netinfo` |
| Testing | Jest · React Native Testing Library · Detox (E2E) |
| CI/CD | GitHub Actions · Fastlane |
| Distribution | Google Play · Apple App Store |

---

## 🗂 Project Structure

```
queuepay/
│
├── src/
│   ├── screens/                        # React Native screen components
│   │   ├── Home/                       # Wallet balance & recent txs
│   │   ├── Send/                       # Payment composition screen
│   │   ├── Queue/                      # Transaction queue viewer
│   │   ├── Receive/                    # QR code display
│   │   ├── History/                    # Confirmed transaction history
│   │   └── Settings/                   # App settings
│   │
│   ├── components/                     # Shared UI components
│   │   ├── QueueStatusBadge.tsx        # Online/offline status indicator
│   │   ├── TxQueueItem.tsx             # Queue list item
│   │   └── OfflineBanner.tsx           # Offline mode banner
│   │
│   ├── services/
│   │   ├── QueueManager.ts             # Core payment queue logic
│   │   ├── SyncEngine.ts               # Background sync orchestrator
│   │   ├── SequenceManager.ts          # Stellar sequence number tracker
│   │   ├── KeyManager.ts               # Secure enclave key operations
│   │   ├── HorizonClient.ts            # Stellar Horizon adapter
│   │   └── RateCache.ts                # Offline-capable exchange rate cache
│   │
│   ├── db/                             # WatermelonDB models & migrations
│   │   ├── models/
│   │   │   ├── QueuedTransaction.ts
│   │   │   ├── Contact.ts
│   │   │   └── RateSnapshot.ts
│   │   ├── schema.ts
│   │   └── migrations/
│   │
│   ├── store/                          # Zustand state stores
│   │   ├── walletStore.ts
│   │   ├── queueStore.ts
│   │   └── connectivityStore.ts
│   │
│   ├── hooks/
│   │   ├── useConnectivity.ts          # Real-time connectivity state
│   │   ├── useQueue.ts                 # Queue state & operations
│   │   └── useStellarAccount.ts        # Account balance & info
│   │
│   └── utils/
│       ├── transactionBuilder.ts       # Stellar transaction assembly
│       └── sequenceResolver.ts         # Offline sequence number math
│
├── android/                            # Android native project
├── ios/                                # iOS native project
│
├── e2e/                                # Detox end-to-end tests
├── __tests__/                          # Jest unit & integration tests
│
├── scripts/
│   ├── deploy-android.sh
│   └── deploy-ios.sh
│
├── docs/
│   ├── offline-architecture.md
│   ├── sequence-number-strategy.md
│   └── security-model.md
│
├── .env.example
└── README.md
```

---

## 🏗 Architecture Overview

```
┌──────────────────────────────────────────────┐
│              QueuePay App (React Native)     │
│                                              │
│  ┌──────────┐  ┌──────────┐  ┌───────────┐  │
│  │  Send UI  │  │ Queue UI │  │ History UI│  │
│  └────┬─────┘  └────┬─────┘  └─────┬─────┘  │
│       │              │              │         │
│  ┌────▼──────────────▼──────────────▼──────┐  │
│  │           Zustand State Layer           │  │
│  └────────────────────┬────────────────────┘  │
│                       │                       │
│  ┌────────────────────▼────────────────────┐  │
│  │    QueueManager + SequenceManager       │  │
│  │    (Core offline queue logic)           │  │
│  └────────────────────┬────────────────────┘  │
│                       │                       │
│  ┌────────────────────▼────────────────────┐  │
│  │         WatermelonDB (SQLite)           │  │
│  │    [QueuedTransaction] [RateSnapshot]   │  │
│  └─────────────────────────────────────────┘  │
│                       │ (when online)          │
└───────────────────────┼──────────────────────┘
                        │
                ┌───────▼────────┐
                │  SyncEngine    │  ← Background fetch
                │  (online only) │
                └───────┬────────┘
                        │ Horizon API
                 Stellar Network
```

### Key Design Decisions

**Offline Sequence Number Strategy:** Stellar transactions require an incrementing sequence number. QueuePay tracks the last known on-chain sequence number locally and increments it for each queued transaction. On sync, if the sequence has drifted (e.g., due to other signers), QueuePay re-sequences queued transactions before submission. See `docs/sequence-number-strategy.md` for the full algorithm.

**Secure Key Architecture:** Private keys are generated on-device and immediately stored in the Android Keystore / iOS Secure Enclave. They are never persisted to SQLite, never transmitted, and signing operations are performed inside the secure element. The app stores only the encrypted public key in SQLite for display purposes.

---

## 🔗 Inter-Project Dependencies

| Dependency | Type | Repository | Notes |
|---|---|---|---|
| `AnchorHub` | Internal | `stellar-oss/anchorhub` | Optional: in-app fiat on/off-ramp (when online) |
| `FiatFlow Widget` | Internal | `stellar-oss/fiatflow-widget` | React Native port used for embedded ramp UI |
| `SEPStack` | Internal | `stellar-oss/sepstack` | SEP-10 auth for anchor interactions |
| `@stellar/stellar-sdk` | External | npm | Transaction building & signing |
| `@react-native-community/netinfo` | External | npm | Connectivity detection |

---

## ✅ Prerequisites

- **Node.js** `>= 20.x`
- **pnpm** `>= 9.x`
- **React Native CLI** `>= 0.74`
- **Android Studio** (for Android development) with SDK 34
- **Xcode 15+** (for iOS development, macOS only)
- **JDK 17** (for Android builds)

```bash
# Verify React Native environment
npx react-native doctor
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/stellar-oss/queuepay.git
cd queuepay
```

### 2. Install Dependencies

```bash
pnpm install

# iOS: install CocoaPods dependencies
cd ios && pod install && cd ..
```

### 3. Configure Environment

```bash
cp .env.example .env
# Edit .env with your Horizon URL, FCM credentials, etc.
```

### 4. Run on Device / Simulator

```bash
# Android
pnpm android

# iOS (macOS only)
pnpm ios
```

---

## 🔑 Environment Variables

| Variable | Required | Description |
|---|---|---|
| `STELLAR_NETWORK` | ✅ | `testnet` or `mainnet` |
| `HORIZON_URL` | ✅ | Horizon API endpoint |
| `ANCHORHUB_API_KEY` | ⬜ | AnchorHub key for in-app ramp (optional) |
| `FCM_SENDER_ID` | ⬜ | Firebase Cloud Messaging sender ID (push notifications) |
| `SENTRY_DSN` | ⬜ | Sentry DSN for crash reporting |
| `RATE_CACHE_TTL_HOURS` | ⬜ | Exchange rate cache TTL (default: `24`) |

---

## ▶️ Running the Project

```bash
# Start Metro bundler
pnpm start

# Android (new terminal)
pnpm android

# iOS (new terminal, macOS only)
pnpm ios

# Android release build
pnpm android:release

# iOS release build
pnpm ios:release
```

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `pnpm start` | Start Metro bundler |
| `pnpm android` | Run on Android device/emulator (debug) |
| `pnpm ios` | Run on iOS simulator (debug) |
| `pnpm test` | Run Jest tests |
| `pnpm test:coverage` | Jest with coverage report |
| `pnpm e2e:android` | Run Detox E2E tests on Android |
| `pnpm e2e:ios` | Run Detox E2E tests on iOS |
| `pnpm lint` | ESLint + TypeScript check |
| `pnpm android:release` | Build Android release APK/AAB |
| `pnpm ios:release` | Build iOS release archive |

---

## 🧪 Testing

```bash
# Unit tests
pnpm test

# Coverage
pnpm test:coverage

# E2E on Android emulator (requires Detox setup)
pnpm e2e:android

# E2E on iOS simulator (macOS only)
pnpm e2e:ios
```

QueuePay's test suite includes:
- **Unit tests** for `QueueManager`, `SequenceManager`, and `SyncEngine` with mocked Horizon
- **Integration tests** for the full offline-queue-then-sync flow
- **E2E tests** via Detox that simulate going offline mid-queue and verifying correct sync behavior

---

## 🚢 Deployment

### Android (Google Play)

```bash
cd android
./gradlew bundleRelease
# Upload build/outputs/bundle/release/android-release.aab to Play Console
```

Or use the automated Fastlane lane:
```bash
fastlane android deploy
```

### iOS (App Store)

```bash
fastlane ios deploy
```

### OTA Updates (Expo Updates / CodePush)

JavaScript-only updates can be deployed OTA without app store review:
```bash
pnpm codepush:android
pnpm codepush:ios
```

---

## ♿ Accessibility

- Full TalkBack (Android) and VoiceOver (iOS) support
- Minimum touch target size of 44×44pt on all interactive elements
- High-contrast offline status indicators
- Large text scaling support (up to 200%)
- Screen tested on low-end Android devices (2GB RAM, Android 10)

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions focused on low-bandwidth optimization and support for new African mobile money payment rails are especially welcome.

---

## 📋 Code of Conduct

See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Report issues to **conduct@stellar-oss.dev**.

---

## 📄 License

Licensed under the **Apache License 2.0** — see [LICENSE](LICENSE).

> **Why Apache 2.0?** QueuePay is designed to be forked and customized by NGOs, financial inclusion projects, and regional fintech companies — Apache 2.0's permissive terms and patent grant make this possible without legal friction.

---


## 🙏 Acknowledgments

- [Stellar Development Foundation](https://stellar.org) — for Horizon and the Stellar network
- [WatermelonDB](https://nozbe.github.io/WatermelonDB/) — for the excellent local-first database
- [M-Pesa](https://developer.safaricom.co.ke) — Inspiration from the world's most successful offline-resilient payment system

---

## 🗺 Roadmap

- [ ] **v1.0** — Stable offline queue, Android + iOS, testnet support
- [ ] **v1.1** — USDC and multi-asset support
- [ ] **v1.2** — QR code payment request generation & scanning
- [ ] **v1.3** — SMS-based transaction broadcasting (USSD gateway) for zero-data scenarios
- [ ] **v2.0** — Bluetooth peer-to-peer signed transaction relay (fully air-gapped payments)

---

## 📝 Changelog

See [CHANGELOG.md](CHANGELOG.md).
