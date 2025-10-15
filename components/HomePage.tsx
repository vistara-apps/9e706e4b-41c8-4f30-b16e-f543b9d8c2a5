'use client';

import { useState, useEffect } from 'react';
import { Wallet, ConnectWallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Identity } from '@coinbase/onchainkit/identity';
import { Coins, Trophy, Users, Zap, Sparkles } from 'lucide-react';
import { MintingCard } from './MintingCard';
import { MiniGame } from './MiniGame';
import { Leaderboard } from './Leaderboard';
import { UserProfile } from './UserProfile';
import { QuestCard } from './QuestCard';

type TabType = 'home' | 'game' | 'leaderboard' | 'profile';

export function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [userScore, setUserScore] = useState(0);
  const [tokenBalance, setTokenBalance] = useState(0);

  const handleGameComplete = (score: number) => {
    setUserScore(prev => prev + score);
    setTokenBalance(prev => prev + score * 10); // 10 tokens per point
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-card border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gradient">Farcaster Quest</h1>
                <p className="text-xs text-text-secondary">Token Forging</p>
              </div>
            </div>
            
            <Wallet>
              <ConnectWallet>
                <div className="flex items-center gap-2 bg-surface px-4 py-2 rounded-lg border border-primary/20">
                  <Avatar className="w-6 h-6" />
                  <Name className="text-sm font-medium" />
                </div>
              </ConnectWallet>
            </Wallet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Coins className="w-5 h-5 text-warning" />
              <span className="text-sm text-text-secondary">$QST Balance</span>
            </div>
            <p className="text-2xl font-bold text-gradient">{tokenBalance.toLocaleString()}</p>
          </div>
          
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Trophy className="w-5 h-5 text-success" />
              <span className="text-sm text-text-secondary">Total Score</span>
            </div>
            <p className="text-2xl font-bold">{userScore.toLocaleString()}</p>
          </div>
          
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-primary" />
              <span className="text-sm text-text-secondary">Daily Streak</span>
            </div>
            <p className="text-2xl font-bold">7 days</p>
          </div>
          
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-accent" />
              <span className="text-sm text-text-secondary">Rank</span>
            </div>
            <p className="text-2xl font-bold">#42</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'home'
                ? 'bg-primary text-white shadow-button'
                : 'bg-surface text-text-secondary hover:bg-opacity-80'
            }`}
          >
            Quests
          </button>
          <button
            onClick={() => setActiveTab('game')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'game'
                ? 'bg-primary text-white shadow-button'
                : 'bg-surface text-text-secondary hover:bg-opacity-80'
            }`}
          >
            Mini Game
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'leaderboard'
                ? 'bg-primary text-white shadow-button'
                : 'bg-surface text-text-secondary hover:bg-opacity-80'
            }`}
          >
            Leaderboard
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
              activeTab === 'profile'
                ? 'bg-primary text-white shadow-button'
                : 'bg-surface text-text-secondary hover:bg-opacity-80'
            }`}
          >
            Profile
          </button>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === 'home' && (
            <>
              <div className="glass-card p-6 mb-6">
                <h2 className="text-2xl font-bold mb-4">Daily Quests</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <QuestCard
                    title="Daily Mining"
                    description="Complete the mini-game to earn tokens"
                    reward={100}
                    status="active"
                    icon={<Coins className="w-6 h-6" />}
                  />
                  <QuestCard
                    title="Social Forge"
                    description="Share your achievement on Farcaster"
                    reward={50}
                    status="active"
                    icon={<Sparkles className="w-6 h-6" />}
                  />
                  <QuestCard
                    title="Community Pool"
                    description="Contribute to the weekly mint pool"
                    reward={200}
                    status="locked"
                    icon={<Users className="w-6 h-6" />}
                  />
                  <QuestCard
                    title="High Score Challenge"
                    description="Beat your personal best"
                    reward={150}
                    status="completed"
                    icon={<Trophy className="w-6 h-6" />}
                  />
                </div>
              </div>
              
              <MintingCard tokenBalance={tokenBalance} />
            </>
          )}
          
          {activeTab === 'game' && (
            <MiniGame onGameComplete={handleGameComplete} />
          )}
          
          {activeTab === 'leaderboard' && (
            <Leaderboard currentUserScore={userScore} />
          )}
          
          {activeTab === 'profile' && (
            <UserProfile score={userScore} tokenBalance={tokenBalance} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="glass-card border-t border-primary/20 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-text-secondary">
              Built on Base • Powered by OnchainKit
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                Docs
              </a>
              <a href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                Contract
              </a>
              <a href="#" className="text-sm text-text-secondary hover:text-primary transition-colors duration-200">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
