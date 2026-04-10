# Architecture Overview

RemitChain is a full-stack payroll solution built on the Stellar network. It consists of three primary layers: the Smart Contract layer (Soroban), the SDK layer (TypeScript), and the Application layer (Next.js).

## System Flow

```text
+----------------+       +-------------------+       +------------------+
|   Employer     |       |   RemitChain      |       |   Stellar        |
|   Dashboard    | ----> |      SDK          | ----> |   Network        |
+----------------+       +-------------------+       +------------------+
                                  |                           |
                                  v                           v
                         +-------------------+       +------------------+
                         |   Anchor APIs     | <---- |   Soroban        |
                         | (SEP-6 / SEP-24)  |       |   Contracts      |
                         +-------------------+       +------------------+
                                  |
                                  v
                         +-------------------+
                         |   Local Rails     |
                         | (NGN/GHS/KES)     |
                         +-------------------+
```

## Package Responsibilities

### 1. @remitchain/sdk
- Construction of Stellar transactions.
- Interaction with Soroban smart contracts.
- Communication with Stellar Anchors for off-ramping.
- Wallet abstraction (Freighter, Albedo, etc.).

### 2. @remitchain/dashboard
- User interface for employers to manage payroll.
- Worker portal to view earnings and withdraw funds.
- Real-time transaction monitoring.

### 3. @remitchain/contracts
- `payment_stream`: Allows employers to stream USDC to workers over time.
- `escrow`: Securely holds funds until specific conditions are met.

## Data Flow: Payroll Execution
1. Employer initiates payroll via Dashboard.
2. SDK constructs a transaction (direct payment or stream initialization).
3. Transaction is signed by Employer's wallet.
4. Transaction is submitted to Stellar.
5. (Optional) Anchor service detects payment and triggers local fiat payout.
