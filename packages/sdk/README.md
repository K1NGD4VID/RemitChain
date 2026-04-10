# @remitchain/sdk

The official JavaScript/TypeScript SDK for RemitChain.

## Installation

```bash
npm install @remitchain/sdk
# or
pnpm add @remitchain/sdk
```

## Usage

```typescript
import { RemitChainClient } from '@remitchain/sdk';

const client = new RemitChainClient({
  network: 'testnet',
  secretKey: 'S...'
});

// Send a one-time payment
await client.payments.send({
  destination: 'G...',
  amount: '100',
  asset: 'USDC'
});
```
