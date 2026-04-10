import WalletConnect from '@/components/WalletConnect';
import WorkerProfile from '@/components/WorkerProfile';
import TransactionHistory from '@/components/TransactionHistory';

export default function WorkerPage() {
  return (
    <div className="max-w-6xl mx-auto p-8">
      <header className="flex justify-between items-center mb-12">
        <h1 className="text-3xl font-bold">Worker Portal</h1>
        <WalletConnect />
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <WorkerProfile />
        </div>
        <div className="lg:col-span-2">
          <TransactionHistory />
        </div>
      </div>
    </div>
  );
}
