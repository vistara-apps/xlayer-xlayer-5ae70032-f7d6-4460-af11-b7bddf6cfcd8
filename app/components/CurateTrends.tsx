'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { PlusCircleIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function CurateTrends() {
  const { isConnected } = useAccount();
  const [trendName, setTrendName] = useState('');
  const [category, setCategory] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [stakeAmount, setStakeAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    alert(`Submitting trend: ${trendName} with ${stakeAmount} OKB stake`);
  };

  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center space-x-3 mb-8">
          <PlusCircleIcon className="w-8 h-8 text-blue-500" />
          <h2 className="text-3xl font-bold text-white">Curate Trends</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-800 p-8 rounded-lg border border-gray-700">
            <h3 className="text-xl font-bold text-white mb-6">Submit New Trend</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Trend Name</label>
                <input
                  type="text"
                  value={trendName}
                  onChange={(e) => setTrendName(e.target.value)}
                  placeholder="#YourTrendHere"
                  className="w-full bg-gray-900 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-gray-900 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  required
                >
                  <option value="">Select category</option>
                  <option value="technology">Technology</option>
                  <option value="finance">Finance</option>
                  <option value="environment">Environment</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="sports">Sports</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Proof URL</label>
                <input
                  type="url"
                  value={proofUrl}
                  onChange={(e) => setProofUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-gray-900 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Stake Amount (OKB)</label>
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(e.target.value)}
                  placeholder="10"
                  className="w-full bg-gray-900 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                  required
                />
                <p className="text-gray-400 text-xs mt-2">
                  Minimum stake: 10 OKB. Returned if trend is verified.
                </p>
              </div>

              <button
                type="submit"
                disabled={!isConnected}
                className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white py-4 rounded-lg font-semibold transition-colors"
              >
                {isConnected ? 'Submit Trend' : 'Connect Wallet to Submit'}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <div className="flex items-center space-x-3 mb-4">
                <ShieldCheckIcon className="w-6 h-6 text-green-500" />
                <h4 className="text-lg font-bold text-white">Curator Rewards</h4>
              </div>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Earn 50 OKB for each verified trend</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Bonus rewards for early submissions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Build reputation as a trusted curator</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-500 mt-1">✓</span>
                  <span>Stake returned on verification</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-800 p-6 rounded-lg border border-gray-700">
              <h4 className="text-lg font-bold text-white mb-4">Your Stats</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-gray-400 text-xs mb-1">Submitted</p>
                  <p className="text-white text-2xl font-bold">0</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-gray-400 text-xs mb-1">Verified</p>
                  <p className="text-green-500 text-2xl font-bold">0</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-gray-400 text-xs mb-1">Earned</p>
                  <p className="text-blue-500 text-2xl font-bold">0 OKB</p>
                </div>
                <div className="bg-gray-900 p-4 rounded-lg">
                  <p className="text-gray-400 text-xs mb-1">Accuracy</p>
                  <p className="text-white text-2xl font-bold">-%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
