'use client';

import { ReactNode } from 'react';
import { Lock, CheckCircle2, ArrowRight } from 'lucide-react';

interface QuestCardProps {
  title: string;
  description: string;
  reward: number;
  status: 'active' | 'completed' | 'locked';
  icon: ReactNode;
}

export function QuestCard({ title, description, reward, status, icon }: QuestCardProps) {
  const getStatusBadge = () => {
    switch (status) {
      case 'completed':
        return (
          <div className="flex items-center gap-1 text-success text-sm font-medium">
            <CheckCircle2 className="w-4 h-4" />
            Completed
          </div>
        );
      case 'locked':
        return (
          <div className="flex items-center gap-1 text-text-secondary text-sm font-medium">
            <Lock className="w-4 h-4" />
            Locked
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-1 text-primary text-sm font-medium">
            <ArrowRight className="w-4 h-4" />
            Start Quest
          </div>
        );
    }
  };

  return (
    <div
      className={`glass-card p-5 transition-all duration-200 cursor-pointer ${
        status === 'active'
          ? 'hover:bg-opacity-15 border-2 border-primary/30'
          : status === 'completed'
          ? 'border-2 border-success/30'
          : 'opacity-60 cursor-not-allowed'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${
          status === 'active' ? 'bg-primary/20 text-primary' :
          status === 'completed' ? 'bg-success/20 text-success' :
          'bg-surface text-text-secondary'
        }`}>
          {icon}
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-sm text-text-secondary mb-3">{description}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-warning font-bold">+{reward} $QST</span>
            </div>
            {getStatusBadge()}
          </div>
        </div>
      </div>
    </div>
  );
}
