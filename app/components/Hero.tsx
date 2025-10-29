'use client';

import { ChartBarIcon, ShieldCheckIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Hero() {
  return (
    <section className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-4">
            Illuminate Tomorrow's Trends Today
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Decentralized trend tracking, verification, and monetization on X Layer. 
            Powered by OKB with negligible gas fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition-colors">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
              <ShieldCheckIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Verified Trends</h3>
            <p className="text-gray-400">
              Immutable, on-chain trend data with transparent verification proofs
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 hover:border-green-500 transition-colors">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
              <ChartBarIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Prediction Markets</h3>
            <p className="text-gray-400">
              Monetize your foresight with micro-stakes prediction markets
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700 hover:border-red-500 transition-colors">
            <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center mb-4">
              <CurrencyDollarIcon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Earn Rewards</h3>
            <p className="text-gray-400">
              Community curators earn OKB for accurate trend identification
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
