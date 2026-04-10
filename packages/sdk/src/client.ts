import { Networks } from '@stellar/stellar-sdk';
import { PaymentService } from './payments/send';

export interface ClientConfig {
  network: 'testnet' | 'mainnet';
  secretKey?: string;
  horizonUrl?: string;
}

export class RemitChainClient {
  public payments: PaymentService;

  constructor(public config: ClientConfig) {
    // TODO: implement client initialization with Stellar SDK
    // Reference: https://developers.stellar.org/docs/start/get-started/create-account
    this.payments = new PaymentService(this);
  }

  get networkPassphrase() {
    return this.config.network === 'mainnet' 
      ? Networks.PUBLIC 
      : Networks.TESTNET;
  }
}
