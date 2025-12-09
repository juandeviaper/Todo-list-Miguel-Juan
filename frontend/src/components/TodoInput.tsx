import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative group mb-6">
      <div className={`absolute -inset-0.5 bg-gradient-to-r from-brand-500 to-indigo-600 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500 ${isFocused ? 'opacity-100' : ''}`}></div>
      <div className="relative flex items-center bg-slate-800 rounded-xl p-2 shadow-2xl border border-slate-700">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="¿Qué necesitas hacer hoy?"
          className="w-full bg-transparent text-white placeholder-slate-500 px-4 py-3 outline-none text-lg"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="p-3 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg shadow-brand-500/20"
          aria-label="Añadir tarea"
        >
          <Plus size={24} />
        </button>
      </div>
    </form>
  );
};