'use client';

import { Trophy, Medal, Award } from 'lucide-react';

interface LeaderboardProps {
  currentUserScore: number;
}

interface LeaderboardEntry {
  rank: number;
  username: string;
  score: number;
  tokens: number;
  avatar: string;
}

const mockLeaderboard: LeaderboardEntry[] = [
  { rank: 1, username: 'cryptoking.eth', score: 15420, tokens: 154200, avatar: '👑' },
  { rank: 2, username: 'tokenmaster', score: 12350, tokens: 123500, avatar: '🎯' },
  { rank: 3, username: 'basebuilder', score: 10890, tokens: 108900, avatar: '🏗️' },
  { rank: 4, username: 'questwarrior', score: 9560, tokens: 95600, avatar: '⚔️' },
  { rank: 5, username: 'coinfarmer', score: 8720, tokens: 87200, avatar: '🌾' },
  { rank: 6, username: 'nftcollector', score: 7890, tokens: 78900, avatar: '🖼️' },
  { rank: 7, username: 'defiwhale', score: 6540, tokens: 65400, avatar: '🐋' },
  { rank: 8, username: 'gamerguru', score: 5430, tokens: 54300, avatar: '🎮' },
];

export function Leaderboard({ currentUserScore }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-warning" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <span className="text-text-secondary font-bold">#{rank}</span>;
    }
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <Trophy className="w-8 h-8 text-warning" />
        <div>
          <h2 className="text-2xl font-bold">Global Leaderboard</h2>
          <p className="text-sm text-text-secondary">Top players this season</p>
        </div>
      </div>

      <div className="space-y-3">
        {mockLeaderboard.map((entry) => (
          <div
            key={entry.rank}
            className={`glass-card p-4 hover:bg-opacity-15 transition-all duration-200 ${
              entry.rank <= 3 ? 'border-2 border-primary/30' : ''
            }`}
          >
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-12 flex items-center justify-center">
                {getRankIcon(entry.rank)}
              </div>
              
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-surface flex items-center justify-center text-2xl">
                {entry.avatar}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{entry.username}</p>
                <p className="text-sm text-text-secondary">
                  {entry.tokens.toLocaleString()} $QST
                </p>
              </div>
              
              <div className="text-right">
                <p className="text-xl font-bold text-gradient">{entry.score.toLocaleString()}</p>
                <p className="text-xs text-text-secondary">points</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 glass-card p-4 border-2 border-primary">
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0 w-12 flex items-center justify-center">
            <span className="text-text-secondary font-bold">#42</span>
          </div>
          
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center text-2xl">
            🎮
          </div>
          
          <div className="flex-1 min-w-0">
            <p className="font-semibold">You</p>
            <p className="text-sm text-text-secondary">
              {(currentUserScore * 10).toLocaleString()} $QST
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-xl font-bold text-gradient">{currentUserScore.toLocaleString()}</p>
            <p className="text-xs text-text-secondary">points</p>
          </div>
        </div>
      </div>
    </div>
  );
}
