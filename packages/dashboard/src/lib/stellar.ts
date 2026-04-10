import { RemitChainClient } from '@remitchain/sdk';

export const stellarClient = new RemitChainClient({
  network: (process.env.NEXT_PUBLIC_STELLAR_NETWORK as any) || 'testnet',
  horizonUrl: process.env.NEXT_PUBLIC_STELLAR_HORIZON_URL,
});

/**
 * // TODO: implement helper functions for dashboard-specific Stellar logic
 */
