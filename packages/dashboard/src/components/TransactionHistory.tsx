'use client';

export default function TransactionHistory() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
      {/* TODO: implement history list using @remitchain/sdk and Horizon API */}
      <div className="text-gray-500 text-center py-12">
        No transactions found.
      </div>
    </div>
  );
}
