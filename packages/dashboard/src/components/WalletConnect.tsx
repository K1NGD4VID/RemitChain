'use client';

import { useState } from 'react';

export default function WalletConnect() {
  const [address, setAddress] = useState<string | null>(null);

  const connect = async () => {
    // TODO: implement wallet connection using @stellar/freighter-api
    setAddress('G...ABC');
  };

  return (
    <button 
      onClick={connect}
      className="px-4 py-2 bg-gray-900 text-white rounded-full text-sm font-medium hover:bg-gray-800"
    >
      {address ? `Connected: ${address.slice(0, 4)}...${address.slice(-4)}` : 'Connect Wallet'}
    </button>
  );
}
