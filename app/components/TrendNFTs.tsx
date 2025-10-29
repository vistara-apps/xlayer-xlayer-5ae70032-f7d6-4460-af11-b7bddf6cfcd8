'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { SparklesIcon, LockClosedIcon } from '@heroicons/react/24/outline';

interface NFT {
  id: string;
  name: string;
  associatedTrend: string;
  unlockCondition: string;
  price: string;
  image: string;
  isUnlocked: boolean;
}

export default function TrendNFTs() {
  const { isConnected } = useAccount();
  const [nfts] = useState<NFT[]>([
    {
      id: '1',
      name: 'AI Revolution Genesis',
      associatedTrend: '#AIRevolution',
      unlockCondition: 'Unlocks when trend reaches top 5',
      price: '25 OKB',
      image: '🤖',
      isUnlocked: false,
    },
    {
      id: '2',
      name: 'Crypto Spring Bloom',
      associatedTrend: '#CryptoSpring',
      unlockCondition: 'Unlocks exclusive trading signals',
      price: '30 OKB',
      image: '🌸',
      isUnlocked: true,
    },
    {
      id: '3',
      name: 'Green Energy Pioneer',
      associatedTrend: '#GreenEnergy2024',
      unlockCondition: 'Unlocks when verified for 7 days',
      price: '20 OKB',
      image: '⚡',
      isUnlocked: false,
    },
  ]);

  const handleMint = (nftId: string) => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    alert(`Minting NFT ${nftId}`);
  };

  return (
    <section className="bg-gray-800 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center space-x-3 mb-8">
          <SparklesIcon className="w-8 h-8 text-red-500" />
          <h2 className="text-3xl font-bold text-white">Trend-Locked NFTs</h2>
        </div>

        <p className="text-gray-400 mb-8 max-w-3xl">
          Own unique digital collectibles with dynamic utility tied to trending topics. 
          NFTs unlock exclusive content and rewards as their associated trends perform.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nfts.map((nft) => (
            <div
              key={nft.id}
              className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden hover:border-blue-500 transition-all hover:shadow-lg"
            >
              <div className="bg-gray-800 h-48 flex items-center justify-center text-6xl">
                {nft.image}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-bold text-white">{nft.name}</h3>
                  {nft.isUnlocked ? (
                    <div className="bg-green-500 px-2 py-1 rounded text-xs text-white font-semibold">
                      UNLOCKED
                    </div>
                  ) : (
                    <LockClosedIcon className="w-5 h-5 text-gray-500" />
                  )}
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-gray-400 text-sm">Trend:</span>
                    <span className="text-blue-500 text-sm font-semibold">
                      {nft.associatedTrend}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">{nft.unlockCondition}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                  <span className="text-white font-bold text-lg">{nft.price}</span>
                  <button
                    onClick={() => handleMint(nft.id)}
                    disabled={!isConnected}
                    className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    Mint
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gray-900 p-8 rounded-lg border border-gray-700">
          <h3 className="text-xl font-bold text-white mb-4">How Trend-Locked NFTs Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl mb-3">1️⃣</div>
              <h4 className="text-white font-semibold mb-2">Mint NFT</h4>
              <p className="text-gray-400 text-sm">
                Purchase an NFT tied to a trending topic with low gas fees on X Layer
              </p>
            </div>
            <div>
              <div className="text-3xl mb-3">2️⃣</div>
              <h4 className="text-white font-semibold mb-2">Track Performance</h4>
              <p className="text-gray-400 text-sm">
                Monitor your trend's performance on-chain with real-time updates
              </p>
            </div>
            <div>
              <div className="text-3xl mb-3">3️⃣</div>
              <h4 className="text-white font-semibold mb-2">Unlock Rewards</h4>
              <p className="text-gray-400 text-sm">
                Automatically unlock exclusive content and earn tokens when conditions are met
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
