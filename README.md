# Farcaster Quest: Token Forging

A Base Mini App that combines ERC20 token minting with engaging gameplay and social features.

## Features

- 🎮 **Mini-Game**: Interactive token collector game with real-time scoring
- 💎 **Token Minting**: Gasless ERC20 token minting powered by Base
- 🏆 **Leaderboard**: Global rankings and competitive gameplay
- 👤 **User Profiles**: Personalized profiles with achievements and stats
- 🎯 **Daily Quests**: Engaging challenges with token rewards
- 🤝 **Social Features**: Farcaster integration for sharing and community

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (Ethereum L2)
- **Wallet**: OnchainKit (Coinbase)
- **Social**: Farcaster MiniKit SDK
- **Styling**: Tailwind CSS with Coinbase theme
- **Language**: TypeScript

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your OnchainKit API key and contract addresses.

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Smart Contracts

Deploy the following contracts to Base:

1. **ERC20 Token Contract**: Custom token with minting logic
2. **Game Logic Contract**: Manages gameplay and reward distribution

## Gasless Transactions

This app uses Coinbase Paymaster for gas-sponsored transactions, providing a seamless user experience.

## Farcaster Integration

The app integrates with Farcaster for:
- User authentication and identity
- Social sharing and notifications
- Community features and leaderboards

## License

MIT
