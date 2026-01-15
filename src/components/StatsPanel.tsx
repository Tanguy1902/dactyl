import React from 'react';
import { Timer, Zap, Target, AlertCircle } from 'lucide-react';
import type { TypingStats } from '../hooks/useTypingEngine';

interface StatsPanelProps {
  stats: TypingStats;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl">
      <StatCard 
        icon={<Zap className="w-5 h-5 text-yellow-400" />} 
        label="WPM" 
        value={stats.wpm} 
        unit="Mots/min"
      />
      <StatCard 
        icon={<Target className="w-5 h-5 text-green-400" />} 
        label="Précision" 
        value={stats.accuracy} 
        unit="%"
      />
      <StatCard 
        icon={<AlertCircle className="w-5 h-5 text-red-400" />} 
        label="Erreurs" 
        value={stats.errors} 
      />
      <StatCard 
        icon={<Timer className="w-5 h-5 text-blue-400" />} 
        label="Temps" 
        value={stats.timeElapsed} 
        unit="s"
      />
    </div>
  );
};

const StatCard = ({ icon, label, value, unit }: { icon: React.ReactNode, label: string, value: number | string, unit?: string }) => (
  <div className="glass p-4 rounded-2xl flex flex-col gap-1 items-center justify-center border-white/5 hover:border-white/10 transition-colors">
    <div className="flex items-center gap-2 opacity-60">
      {icon}
      <span className="text-xs font-semibold uppercase tracking-wider">{label}</span>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="text-2xl font-bold text-white">{value}</span>
      {unit && <span className="text-xs text-white/40">{unit}</span>}
    </div>
  </div>
);
