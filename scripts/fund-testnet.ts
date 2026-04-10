/**
 * Script to fund Stellar testnet accounts using Friendbot.
 * // TODO: implement full funding logic using @stellar/stellar-sdk
 */

import axios from 'axios';

async function fundAccount(publicKey: string) {
  console.log(`Funding account: ${publicKey}...`);
  try {
    const response = await axios.get(`https://friendbot.stellar.org/?addr=${publicKey}`);
    if (response.status === 200) {
      console.log('✅ Account funded successfully!');
    }
  } catch (error) {
    console.error('❌ Failed to fund account:', error);
  }
}

// Example usage
const testPublicKey = process.argv[2];
if (testPublicKey) {
  fundAccount(testPublicKey);
} else {
  console.log('Please provide a public key: tsx scripts/fund-testnet.ts <PUBLIC_KEY>');
}
