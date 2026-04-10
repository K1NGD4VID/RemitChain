'use client';

export default function WorkerProfile() {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold mb-4">My Profile</h2>
      {/* TODO: implement profile details and withdrawal options */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Total Earnings</span>
          <span className="font-bold">1,250.00 USDC</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-gray-600">Available to Withdraw</span>
          <span className="font-bold text-green-600">450.00 USDC</span>
        </div>
        <button className="w-full py-2 border border-blue-600 text-blue-600 rounded-md font-medium hover:bg-blue-50">
          Withdraw to Bank (NGN)
        </button>
      </div>
    </div>
  );
}
