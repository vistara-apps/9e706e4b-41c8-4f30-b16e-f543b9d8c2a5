'use client';

import { useState } from 'react';
import { Coins, Loader2 } from 'lucide-react';

interface MintingCardProps {
  tokenBalance: number;
}

export function MintingCard({ tokenBalance }: MintingCardProps) {
  const [tokenName, setTokenName] = useState('');
  const [isMinting, setIsMinting] = useState(false);
  const [mintSuccess, setMintSuccess] = useState(false);

  const handleMint = async () => {
    if (!tokenName.trim()) return;
    
    setIsMinting(true);
    
    // Simulate minting transaction
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsMinting(false);
    setMintSuccess(true);
    
    setTimeout(() => {
      setMintSuccess(false);
      setTokenName('');
    }, 3000);
  };

  return (
    <div className="glass-card p-8 pulse-glow">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
          <Coins className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">ERC-20 Token Minting</h2>
          <p className="text-sm text-text-secondary">Gasless minting powered by Base</p>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Wallet Balance: <span className="text-gradient font-bold">{tokenBalance} $QST</span>
          </label>
          <input
            type="text"
            value={tokenName}
            onChange={(e) => setTokenName(e.target.value)}
            placeholder="Enter token name"
            className="input-field"
            disabled={isMinting}
          />
        </div>

        <button
          onClick={handleMint}
          disabled={isMinting || !tokenName.trim()}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isMinting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Minting...
            </>
          ) : mintSuccess ? (
            <>
              <Coins className="w-5 h-5" />
              Minted Successfully!
            </>
          ) : (
            <>
              <Coins className="w-5 h-5" />
              Mint Token
            </>
          )}
        </button>

        {mintSuccess && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 text-center">
            <p className="text-success font-medium">
              🎉 Successfully minted 100 $QST tokens!
            </p>
          </div>
        )}

        <div className="bg-surface/50 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Gas Fee</span>
            <span className="text-success font-medium">Sponsored ✨</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Network</span>
            <span className="text-text-primary">Base Mainnet</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-text-secondary">Mint Rate</span>
            <span className="text-text-primary">100 $QST per action</span>
          </div>
        </div>
      </div>
    </div>
  );
}
