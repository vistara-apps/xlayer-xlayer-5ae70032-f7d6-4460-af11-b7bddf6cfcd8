'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export default function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <header className="bg-gray-800 border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">TB</span>
            </div>
            <div>
              <h1 className="text-white text-xl font-bold">TrendBeacon</h1>
              <p className="text-gray-400 text-xs">X Layer Network</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {isConnected ? (
              <>
                <div className="bg-gray-700 px-4 py-2 rounded-lg">
                  <p className="text-gray-400 text-xs">Connected</p>
                  <p className="text-white text-sm font-mono">
                    {address?.slice(0, 6)}...{address?.slice(-4)}
                  </p>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
                >
                  <ArrowRightOnRectangleIcon className="w-5 h-5" />
                  <span>Disconnect</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center space-x-2 transition-colors shadow-lg"
              >
                <WalletIcon className="w-5 h-5" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
