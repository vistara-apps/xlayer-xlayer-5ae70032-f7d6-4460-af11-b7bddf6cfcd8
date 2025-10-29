'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { ChartBarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

interface Market {
  id: string;
  topic: string;
  predictionGoal: string;
  totalPool: string;
  endTime: string;
  yesPercentage: number;
  noPercentage: number;
}

export default function PredictionMarkets() {
  const { isConnected } = useAccount();
  const [selectedMarket, setSelectedMarket] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState('');
  const [prediction, setPrediction] = useState<'yes' | 'no' | null>(null);

  const [markets] = useState<Market[]>([
    {
      id: '1',
      topic: '#AIRevolution',
      predictionGoal: 'Will reach top 10 trending by tomorrow',
      totalPool: '1,250 OKB',
      endTime: '18 hours',
      yesPercentage: 65,
      noPercentage: 35,
    },
    {
      id: '2',
      topic: '#CryptoSpring',
      predictionGoal: 'Will maintain top 5 for 48 hours',
      totalPool: '890 OKB',
      endTime: '2 days',
      yesPercentage: 52,
      noPercentage: 48,
    },
  ]);

  const handlePlaceBet = () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    if (!betAmount || !prediction) {
      alert('Please enter bet amount and select prediction');
      return;
    }
    alert(`Placing ${betAmount} OKB bet on ${prediction.toUpperCase()} for market ${selectedMarket}`);
  };

  return (
    <section className="bg-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center space-x-3 mb-8">
          <ChartBarIcon className="w-8 h-8 text-green-500" />
          <h2 className="text-3xl font-bold text-white">Prediction Markets</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {markets.map((market) => (
              <div
                key={market.id}
                className={`bg-gray-900 p-6 rounded-lg border ${
                  selectedMarket === market.id ? 'border-blue-500' : 'border-gray-700'
                } hover:border-blue-500 transition-all cursor-pointer`}
                onClick={() => setSelectedMarket(market.id)}
              >
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-2">{market.topic}</h3>
                  <p className="text-gray-400">{market.predictionGoal}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <p className="text-gray-400 text-xs mb-1">Total Pool</p>
                    <p className="text-white font-semibold">{market.totalPool}</p>
                  </div>
                  <div className="bg-gray-800 p-3 rounded-lg">
                    <p className="text-gray-400 text-xs mb-1">Ends In</p>
                    <p className="text-white font-semibold">{market.endTime}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-500 font-semibold">YES {market.yesPercentage}%</span>
                    <span className="text-red-500 font-semibold">NO {market.noPercentage}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-lg h-3 flex overflow-hidden">
                    <div
                      className="bg-green-500"
                      style={{ width: `${market.yesPercentage}%` }}
                    />
                    <div
                      className="bg-red-500"
                      style={{ width: `${market.noPercentage}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gray-900 p-8 rounded-lg border border-gray-700 h-fit sticky top-6">
            <h3 className="text-2xl font-bold text-white mb-6">Place Your Bet</h3>

            {!selectedMarket ? (
              <p className="text-gray-400 text-center py-8">
                Select a market to place your bet
              </p>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Bet Amount (OKB)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={betAmount}
                      onChange={(e) => setBetAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-gray-800 text-white px-4 py-3 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                    />
                    <CurrencyDollarIcon className="w-5 h-5 text-gray-400 absolute right-3 top-3" />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-3">Your Prediction</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => setPrediction('yes')}
                      className={`py-4 rounded-lg font-semibold transition-all ${
                        prediction === 'yes'
                          ? 'bg-green-500 text-white shadow-lg'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      YES
                    </button>
                    <button
                      onClick={() => setPrediction('no')}
                      className={`py-4 rounded-lg font-semibold transition-all ${
                        prediction === 'no'
                          ? 'bg-red-500 text-white shadow-lg'
                          : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                      }`}
                    >
                      NO
                    </button>
                  </div>
                </div>

                <button
                  onClick={handlePlaceBet}
                  disabled={!isConnected || !betAmount || !prediction}
                  className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white py-4 rounded-lg font-semibold transition-colors"
                >
                  {isConnected ? 'Place Bet' : 'Connect Wallet to Bet'}
                </button>

                <p className="text-gray-400 text-xs text-center">
                  Gas fees on X Layer are negligible (~$0.001)
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
