'use client';

import { useState, useEffect, useCallback } from 'react';
import { Coins, Play, RotateCcw } from 'lucide-react';

interface MiniGameProps {
  onGameComplete: (score: number) => void;
}

interface Coin {
  id: number;
  x: number;
  y: number;
  collected: boolean;
}

export function MiniGame({ onGameComplete }: MiniGameProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [coins, setCoins] = useState<Coin[]>([]);
  const [playerX, setPlayerX] = useState(50);

  const spawnCoin = useCallback(() => {
    const newCoin: Coin = {
      id: Date.now(),
      x: Math.random() * 90 + 5,
      y: 0,
      collected: false,
    };
    setCoins(prev => [...prev, newCoin]);
  }, []);

  const startGame = () => {
    setIsPlaying(true);
    setScore(0);
    setTimeLeft(30);
    setCoins([]);
    setPlayerX(50);
  };

  const endGame = useCallback(() => {
    setIsPlaying(false);
    onGameComplete(score);
  }, [score, onGameComplete]);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying, endGame]);

  useEffect(() => {
    if (!isPlaying) return;

    const spawner = setInterval(spawnCoin, 1000);
    return () => clearInterval(spawner);
  }, [isPlaying, spawnCoin]);

  useEffect(() => {
    if (!isPlaying) return;

    const mover = setInterval(() => {
      setCoins(prev => {
        const updated = prev.map(coin => ({
          ...coin,
          y: coin.y + 2,
        })).filter(coin => coin.y < 100);

        // Check collisions
        updated.forEach(coin => {
          if (!coin.collected && 
              coin.y > 80 && coin.y < 95 && 
              Math.abs(coin.x - playerX) < 8) {
            coin.collected = true;
            setScore(s => s + 10);
          }
        });

        return updated.filter(coin => !coin.collected);
      });
    }, 50);

    return () => clearInterval(mover);
  }, [isPlaying, playerX]);

  useEffect(() => {
    if (!isPlaying) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setPlayerX(prev => Math.max(5, prev - 5));
      } else if (e.key === 'ArrowRight') {
        setPlayerX(prev => Math.min(95, prev + 5));
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying]);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold mb-1">Token Collector</h2>
          <p className="text-sm text-text-secondary">Collect falling coins to earn $QST tokens!</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-gradient">{score}</div>
          <div className="text-sm text-text-secondary">Score</div>
        </div>
      </div>

      {!isPlaying ? (
        <div className="game-container aspect-video flex flex-col items-center justify-center gap-6 p-8">
          <div className="text-center">
            <Coins className="w-16 h-16 text-warning mx-auto mb-4 coin-animation" />
            <h3 className="text-xl font-bold mb-2">Ready to Play?</h3>
            <p className="text-text-secondary mb-6">
              Use arrow keys to move and collect falling coins!
            </p>
          </div>
          <button onClick={startGame} className="btn-primary flex items-center gap-2">
            <Play className="w-5 h-5" />
            Start Game
          </button>
        </div>
      ) : (
        <div className="game-container aspect-video relative">
          {/* Timer */}
          <div className="absolute top-4 left-4 bg-surface/80 px-4 py-2 rounded-lg">
            <span className="text-sm font-medium">Time: {timeLeft}s</span>
          </div>

          {/* Score */}
          <div className="absolute top-4 right-4 bg-surface/80 px-4 py-2 rounded-lg">
            <span className="text-sm font-medium">Score: {score}</span>
          </div>

          {/* Game Area */}
          <div className="relative w-full h-full">
            {/* Coins */}
            {coins.map(coin => (
              <div
                key={coin.id}
                className="absolute w-8 h-8 transition-all duration-100"
                style={{
                  left: `${coin.x}%`,
                  top: `${coin.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <Coins className="w-8 h-8 text-warning coin-animation" />
              </div>
            ))}

            {/* Player */}
            <div
              className="absolute bottom-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center transition-all duration-100"
              style={{
                left: `${playerX}%`,
                transform: 'translateX(-50%)',
              }}
            >
              <span className="text-2xl">🎮</span>
            </div>
          </div>

          {/* Controls Hint */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-surface/80 px-4 py-2 rounded-lg">
            <span className="text-xs text-text-secondary">← → Arrow Keys to Move</span>
          </div>
        </div>
      )}

      {!isPlaying && score > 0 && (
        <div className="mt-6 bg-success/10 border border-success/20 rounded-lg p-4 text-center">
          <p className="text-success font-medium mb-2">
            🎉 Game Complete! You earned {score * 10} $QST tokens!
          </p>
          <button onClick={startGame} className="btn-secondary flex items-center gap-2 mx-auto mt-4">
            <RotateCcw className="w-4 h-4" />
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
