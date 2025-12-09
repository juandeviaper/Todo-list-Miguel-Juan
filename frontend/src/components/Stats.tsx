import React from 'react';
import { TodoStats } from '../types';

interface StatsProps {
  stats: TodoStats;
}

export const Stats: React.FC<StatsProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
        <span className="block text-2xl font-bold text-white">{stats.total}</span>
        <span className="text-xs text-slate-400 uppercase tracking-wider">Total</span>
      </div>
      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
        <span className="block text-2xl font-bold text-brand-400">{stats.active}</span>
        <span className="text-xs text-slate-400 uppercase tracking-wider">Pendientes</span>
      </div>
      <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 text-center">
        <span className="block text-2xl font-bold text-green-400">{stats.completed}</span>
        <span className="text-xs text-slate-400 uppercase tracking-wider">Hechas</span>
      </div>
    </div>
  );
};