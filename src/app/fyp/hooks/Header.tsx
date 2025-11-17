
import React from 'react';
import type { UserStats } from '../types';
import { XPIcon, EdCoinIcon, StreakIcon } from '../StatIcons';

interface HeaderProps {
  stats: UserStats;
}

export const Header: React.FC<HeaderProps> = ({ stats }) => {
  return (
    <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
      <div className="flex justify-between items-center text-white">
        <div className="flex items-center space-x-4">
          <StatItem icon={<XPIcon />} value={stats.xp} />
          <StatItem icon={<EdCoinIcon />} value={stats.edCoins} />
        </div>
        <StatItem icon={<StreakIcon />} value={stats.streak} />
      </div>
    </div>
  );
};

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
}

const StatItem: React.FC<StatItemProps> = ({ icon, value }) => (
  <div className="flex items-center space-x-2 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
    {icon}
    <span className="font-bold text-sm tracking-wider">{value.toLocaleString()}</span>
  </div>
);
