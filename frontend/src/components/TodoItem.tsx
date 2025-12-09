import React, { useState, useRef, useEffect } from 'react';
import { Trash2, Edit2, Check, X, CheckCircle2, Circle } from 'lucide-react';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (id: number, text: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleUpdate = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleUpdate();
    if (e.key === 'Escape') handleCancel();
  };

  return (
    <div 
      className={`group relative flex items-center justify-between p-4 mb-3 rounded-xl border transition-all duration-300 ${
        todo.completed 
          ? 'bg-slate-800/50 border-slate-700/50 opacity-75' 
          : 'bg-slate-800 border-slate-700 hover:border-brand-500/50 shadow-sm hover:shadow-lg hover:shadow-brand-500/10'
      }`}
    >
      <div className="flex items-center gap-4 flex-1 overflow-hidden">
        <button
          onClick={() => onToggle(todo.id)}
          className={`flex-shrink-0 transition-colors duration-300 ${todo.completed ? 'text-green-500' : 'text-slate-500 hover:text-brand-400'}`}
        >
          {todo.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
        </button>

        {isEditing ? (
          <div className="flex-1 mr-2">
            <input
              ref={inputRef}
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleUpdate}
              className="w-full bg-slate-900/50 text-white px-3 py-1.5 rounded-lg border border-brand-500/50 outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
        ) : (
          <span 
            className={`flex-1 text-lg truncate transition-all duration-300 ${
              todo.completed ? 'text-slate-500 line-through decoration-slate-600' : 'text-slate-100'
            }`}
            title={todo.title}
          >
            {todo.title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
        {isEditing ? (
          <>
            <button 
              onClick={handleUpdate}
              className="p-2 text-green-400 hover:bg-green-400/10 rounded-lg transition-colors"
            >
              <Check size={18} />
            </button>
            <button 
              onClick={handleCancel}
              className="p-2 text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
            >
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => setIsEditing(true)}
              disabled={todo.completed}
              className="p-2 text-slate-400 hover:text-brand-400 hover:bg-brand-400/10 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <Edit2 size={18} />
            </button>
            <button 
              onClick={() => onDelete(todo.id)}
              className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};