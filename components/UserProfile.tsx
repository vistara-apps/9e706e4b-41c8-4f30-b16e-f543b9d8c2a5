'use client';

import { Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar } from '@coinbase/onchainkit/identity';
import { Trophy, Coins, Zap, Award, Target, Star } from 'lucide-react';

interface UserProfileProps {
  score: number;
  tokenBalance: number;
}

export function UserProfile({ score, tokenBalance }: UserProfileProps) {
  const achievements = [
    { id: 1, name: 'First Steps', description: 'Complete your first quest', icon: '🎯', unlocked: true },
    { id: 2, name: 'Token Master', description: 'Mint 1000 tokens', icon: '💎', unlocked: true },
    { id: 3, name: 'Speed Runner', description: 'Complete a quest in under 30s', icon: '⚡', unlocked: true },
    { id: 4, name: 'Social Butterfly', description: 'Share 10 achievements', icon: '🦋', unlocked: false },
    { id: 5, name: 'High Roller', description: 'Score 10,000 points', icon: '🎰', unlocked: false },
    { id: 6, name: 'Legendary', description: 'Reach top 10 on leaderboard', icon: '👑', unlocked: false },
  ];

  const stats = [
    { label: 'Total Score', value: score.toLocaleString(), icon: Trophy, color: 'text-warning' },
    { label: '$QST Balance', value: tokenBalance.toLocaleString(), icon: Coins, color: 'text-success' },
    { label: 'Daily Streak', value: '7 days', icon: Zap, color: 'text-primary' },
    { label: 'Quests Completed', value: '24', icon: Target, color: 'text-accent' },
    { label: 'Achievements', value: '3/6', icon: Award, color: 'text-warning' },
    { label: 'Global Rank', value: '#42', icon: Star, color: 'text-success' },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="glass-card p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <Wallet>
            <div className="flex-shrink-0">
              <Avatar className="w-24 h-24 rounded-full border-4 border-primary" />
            </div>
          </Wallet>
          
          <div className="flex-1 text-center md:text-left">
            <Wallet>
              <Name className="text-2xl font-bold mb-2" />
            </Wallet>
            <p className="text-text-secondary mb-4">
              Member since January 2024 • Level 12 Forger
            </p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                🔥 7 Day Streak
              </span>
              <span className="px-3 py-1 bg-success/20 text-success rounded-full text-sm font-medium">
                ⭐ Top 50
              </span>
              <span className="px-3 py-1 bg-warning/20 text-warning rounded-full text-sm font-medium">
                🏆 Quest Master
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-sm text-text-secondary">{stat.label}</span>
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-warning" />
          Achievements
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`glass-card p-4 transition-all duration-200 ${
                achievement.unlocked
                  ? 'border-2 border-primary/30 hover:bg-opacity-15'
                  : 'opacity-50 grayscale'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">{achievement.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{achievement.name}</h4>
                  <p className="text-sm text-text-secondary">{achievement.description}</p>
                  {achievement.unlocked && (
                    <span className="inline-block mt-2 text-xs text-success font-medium">
                      ✓ Unlocked
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { action: 'Completed Daily Quest', reward: '+100 $QST', time: '2 hours ago', icon: '🎯' },
            { action: 'Achieved High Score', reward: '+50 $QST', time: '5 hours ago', icon: '🏆' },
            { action: 'Shared Achievement', reward: '+25 $QST', time: '1 day ago', icon: '📢' },
            { action: 'Joined Community Pool', reward: '+200 $QST', time: '2 days ago', icon: '🤝' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-3 bg-surface/50 rounded-lg">
              <div className="text-2xl">{activity.icon}</div>
              <div className="flex-1">
                <p className="font-medium">{activity.action}</p>
                <p className="text-sm text-text-secondary">{activity.time}</p>
              </div>
              <div className="text-success font-semibold">{activity.reward}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
