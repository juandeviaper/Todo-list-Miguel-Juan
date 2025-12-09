import React from 'react';
import { FilterType, TodoStats } from '../types';
import { Trash } from 'lucide-react';

interface FiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onClearCompleted: () => void;
  stats: TodoStats;
}

export const Filters: React.FC<FiltersProps> = ({ currentFilter, onFilterChange, onClearCompleted, stats }) => {
  const filters = [
    { type: FilterType.ALL, label: 'Todas' },
    { type: FilterType.ACTIVE, label: 'Activas' },
    { type: FilterType.COMPLETED, label: 'Completadas' },
  ];

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 py-4 border-t border-slate-700/50">
      <div className="flex p-1 bg-slate-800 rounded-xl border border-slate-700">
        {filters.map((f) => (
          <button
            key={f.type}
            onClick={() => onFilterChange(f.type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              currentFilter === f.type
                ? 'bg-slate-700 text-white shadow-lg'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {stats.completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-red-400/10"
        >
          <Trash size={16} />
          Borrar completadas
        </button>
      )}
    </div>
  );
};