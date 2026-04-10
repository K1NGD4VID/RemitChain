import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-6xl font-bold mb-8">RemitChain 🌊</h1>
      <p className="text-xl mb-12 text-center max-w-2xl">
        Instant, borderless payroll for African gig workers — powered by Stellar & USDC.
      </p>
      <div className="flex gap-4">
        <Link href="/employer" className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
          Employer Dashboard
        </Link>
        <Link href="/worker" className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition">
          Worker Portal
        </Link>
      </div>
    </main>
  );
}
