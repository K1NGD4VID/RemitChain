'use client';

export default function PaymentForm() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">Send Payment</h2>
      {/* TODO: implement payment form using @remitchain/sdk */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Worker Address</label>
          <input type="text" className="w-full p-2 border rounded-md" placeholder="G..." />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Amount (USDC)</label>
          <input type="number" className="w-full p-2 border rounded-md" placeholder="0.00" />
        </div>
        <button className="w-full py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700">
          Send USDC
        </button>
      </div>
    </div>
  );
}
