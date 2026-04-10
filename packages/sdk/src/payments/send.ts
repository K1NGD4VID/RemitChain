import { RemitChainClient } from '../client';

export interface SendPaymentParams {
  destination: string;
  amount: string;
  asset: string;
}

export class PaymentService {
  constructor(private client: RemitChainClient) {}

  /**
   * Sends a one-time payment on the Stellar network.
   */
  async send(params: SendPaymentParams): Promise<string> {
    // TODO: implement Stellar transaction construction and submission
    console.log(`Sending ${params.amount} ${params.asset} to ${params.destination}`);
    return 'tx_hash_placeholder';
  }
}
