# RemitChain 🌊

**Instant, borderless payroll for African gig workers — powered by Stellar & USDC**

[![Build Status](https://github.com/remitchain/remitchain/actions/workflows/ci.yml/badge.svg)](https://github.com/remitchain/remitchain/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![pnpm](https://img.shields.io/badge/maintained%20with-pnpm-cc00ff.svg)](https://pnpm.io/)
[![Stellar](https://img.shields.io/badge/Network-Stellar-blue.svg)](https://stellar.org)

RemitChain is an open-source payroll infrastructure designed to bridge the gap between global employers and African talent. By leveraging the Stellar network and USDC, we provide a low-cost, instant, and transparent payment rail that bypasses traditional banking delays and high remittance fees in Nigeria, Ghana, and Kenya.

## How It Works

```text
[ Employer ] 
     |
     | (1) Send USDC via Stellar
     v
[ RemitChain SDK / Dashboard ]
     |
     | (2) Smart Contract Escrow / Stream (Soroban)
     v
[ Stellar Anchor (Yellow Card / Flutterwave) ]
     |
     | (3) Off-ramp to Local Currency (NGN/GHS/KES)
     v
[ Worker Bank Account / Mobile Money ]
```

## Features

- **Instant USDC Payroll**: One-time and recurring payments with near-zero fees.
- **Soroban-powered Streaming**: Real-time payment streaming for gig workers.
- **Plug-and-play Anchors**: Seamless integration with Yellow Card and Flutterwave for local off-ramps.
- **On-chain History**: Immutable proof-of-payment and income history for workers.
- **Embeddable SDK**: Easily integrate RemitChain payments into any JS/TS application.
- **Worker Dashboard**: Manage earnings, view history, and connect wallets.

## Project Structure

- `packages/sdk`: Core JavaScript/TypeScript SDK for interacting with Stellar and RemitChain contracts.
- `packages/dashboard`: Next.js web application for employers and workers.
- `packages/contracts`: Soroban smart contracts for payment streaming and escrow.
- `docs/`: Detailed technical documentation and integration guides.
- `scripts/`: Development utility scripts.

## Getting Started

### Prerequisites

- Node.js 20+
- pnpm 9+
- Rust toolchain (for contracts)
- [Stellar CLI](https://developers.stellar.org/docs/build/smart-contracts/getting-started/setup#install-the-stellar-cli)

### Installation

```bash
git clone https://github.com/remitchain/remitchain.git
cd remitchain
pnpm install
```

### Environment Setup

```bash
cp .env.example .env
```

Edit `.env` and provide the following:
- `STELLAR_NETWORK`: `testnet` or `mainnet`.
- `STELLAR_SECRET_KEY`: Your account secret key.
- `ANCHOR_YELLOWCARD_API_KEY`: For local currency off-ramps.

### Running the Dashboard

```bash
pnpm --filter @remitchain/dashboard dev
```

### Running Tests

```bash
pnpm test
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `STELLAR_NETWORK` | `testnet` or `mainnet` |
| `STELLAR_SECRET_KEY` | Secret key for signing transactions |
| `ANCHOR_YELLOWCARD_API_KEY` | API key for Yellow Card integration |
| `ANCHOR_YELLOWCARD_URL` | Endpoint for Yellow Card SEP-6/24 services |
| `NEXT_PUBLIC_STELLAR_HORIZON_URL` | Horizon API endpoint |
| `DATABASE_URL` | PostgreSQL connection string (optional) |

## Architecture Overview

RemitChain is built as a modular monorepo. The **SDK** handles the heavy lifting of transaction construction and anchor communication. The **Dashboard** provides a user-friendly interface for non-technical users. The **Contracts** ensure trustless payment streaming and escrow logic on the Stellar network.

## Roadmap

- **Phase 1**: Core SDK development, testnet USDC payments, and basic wallet integration.
- **Phase 2**: Dashboard launch, Yellow Card/Flutterwave anchor adapters, and recurring payments.
- **Phase 3**: Soroban streaming contracts, credit scoring based on on-chain history, and mainnet deployment.

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](docs/contributing.md) and our [Wave Program](docs/wave-program.md) for details on how to get involved and earn bounties.

## Drips Wave Program 🌊

RemitChain participates in the [Drips Wave](https://drips.network) program. Look for issues labeled `wave-bounty` to contribute and earn points that convert to rewards.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgements

- [Stellar Development Foundation](https://stellar.org)
- [Drips Network](https://drips.network)
