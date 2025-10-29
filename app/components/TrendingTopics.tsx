'use client';

import { useState } from 'react';
import { FireIcon, CheckBadgeIcon, ClockIcon } from '@heroicons/react/24/solid';

interface Trend {
  id: string;
  name: string;
  category: string;
  confidenceScore: number;
  status: 'Verified' | 'Pending' | 'Debunked';
  timestamp: string;
}

export default function TrendingTopics() {
  const [trends] = useState<Trend[]>([
    {
      id: '1',
      name: '#AIRevolution',
      category: 'Technology',
      confidenceScore: 95,
      status: 'Verified',
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      name: '#CryptoSpring',
      category: 'Finance',
      confidenceScore: 88,
      status: 'Verified',
      timestamp: '4 hours ago',
    },
    {
      id: '3',
      name: '#GreenEnergy2024',
      category: 'Environment',
      confidenceScore: 72,
      status: 'Pending',
      timestamp: '6 hours ago',
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Verified':
        return 'bg-green-500';
      case 'Pending':
        return 'bg-blue-500';
      case 'Debunked':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <section className="bg-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <FireIcon className="w-8 h-8 text-red-500" />
            <h2 className="text-3xl font-bold text-white">Trending Topics</h2>
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors">
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trends.map((trend) => (
            <div
              key={trend.id}
              className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition-all hover:shadow-lg"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{trend.name}</h3>
                  <p className="text-gray-400 text-sm">{trend.category}</p>
                </div>
                <div className={`${getStatusColor(trend.status)} px-3 py-1 rounded-lg`}>
                  <span className="text-white text-xs font-semibold">{trend.status}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-sm">Confidence Score</span>
                  <span className="text-white font-semibold">{trend.confidenceScore}%</span>
                </div>

                <div className="w-full bg-gray-700 rounded-lg h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-lg"
                    style={{ width: `${trend.confidenceScore}%` }}
                  />
                </div>

                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <ClockIcon className="w-4 h-4" />
                  <span>{trend.timestamp}</span>
                  {trend.status === 'Verified' && (
                    <CheckBadgeIcon className="w-4 h-4 text-green-500" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
