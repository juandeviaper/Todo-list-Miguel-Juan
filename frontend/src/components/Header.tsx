import React from 'react';
import { CheckSquare } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="mb-8 text-center space-y-2">
      <div className="flex items-center justify-center gap-3">
        <div className="p-3 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-xl shadow-lg shadow-brand-500/20 transform hover:rotate-6 transition-transform duration-300">
          <CheckSquare size={32} className="text-white" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-400 via-indigo-400 to-brand-400 tracking-tight">
          TODO LIST
          <span className="block text-xl md:text-2xl font-medium text-slate-400 mt-1">
            MIGUEL JUAN
          </span>
        </h1>
      </div>
      <p className="text-slate-400 text-sm md:text-base max-w-md mx-auto">
        Organiza tus tareas diarias de manera eficiente y elegante.
      </p>
    </header>
  );
};