export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">TrendBeacon</h3>
            <p className="text-gray-400 text-sm">
              Decentralized trend tracking and monetization on X Layer
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Verified Trends</li>
              <li>Prediction Markets</li>
              <li>Curator Rewards</li>
              <li>Trend NFTs</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Network</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Chain ID: 196</li>
              <li>Gas Token: OKB</li>
              <li>TPS: 5,000+</li>
              <li>Finality: ~2s</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <a
                  href="https://www.okx.com/explorer/xlayer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  Block Explorer
                </a>
              </li>
              <li>
                <a
                  href="https://docs.xlayer.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://docs.okx.com/wallet/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-500 transition-colors"
                >
                  OKX Wallet
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 TrendBeacon. Built on X Layer.
          </p>
          <div className="flex items-center space-x-4">
            <div className="bg-gray-800 px-4 py-2 rounded-lg">
              <span className="text-gray-400 text-xs">Powered by</span>
              <span className="text-white font-semibold ml-2">X Layer</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
