# TrendBeacon - X Layer dApp

Illuminate tomorrow's trends today, verified and monetized on X Layer.

## Features

- **Verified Trend Reporting**: Immutable, on-chain trend data with transparent verification
- **Community-Curated Oracles**: Earn OKB rewards for identifying and validating trends
- **Prediction Markets**: Monetize your foresight with micro-stakes betting
- **Trend-Locked NFTs**: Dynamic NFTs with utility tied to trending topics

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Wagmi v2** for wallet connection
- **Viem** for blockchain interactions
- **Tailwind CSS** for styling
- **X Layer** (Chain ID: 196) - OKX's Layer 2 solution

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your WalletConnect Project ID to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## X Layer Network Details

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000+
- **Gas Fees**: Negligible (powered by OKB)

## Wallet Connection

Supports:
- OKX Wallet (recommended)
- WalletConnect compatible wallets
- MetaMask (with manual network addition)

## Smart Contract Integration

The dApp is designed to interact with smart contracts for:
- Trend verification and storage
- Prediction market management
- Curator reward distribution
- NFT minting and utility unlocking

## License

MIT
