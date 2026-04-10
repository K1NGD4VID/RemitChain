import { describe, it, expect } from 'vitest';
import { RemitChainClient } from '../src/client';

describe('RemitChain SDK', () => {
  it('should initialize with correct network', () => {
    const client = new RemitChainClient({ network: 'testnet' });
    expect(client.config.network).toBe('testnet');
  });

  it('should have a payment service', () => {
    const client = new RemitChainClient({ network: 'testnet' });
    expect(client.payments).toBeDefined();
  });
});
