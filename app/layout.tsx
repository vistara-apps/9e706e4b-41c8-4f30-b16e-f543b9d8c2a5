import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Farcaster Quest: Token Forging',
  description: 'Mint ERC20 tokens through quests, games, and social actions on Base',
  openGraph: {
    title: 'Farcaster Quest: Token Forging',
    description: 'Mint ERC20 tokens through quests, games, and social actions on Base',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
