import React from 'react';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { Filters } from './components/Filters';
import { Stats } from './components/Stats';
import { useTodos } from './hooks/useTodos';
import { ClipboardList } from 'lucide-react';

const App: React.FC = () => {
  const {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    stats
  } = useTodos();

  return (
    <div className="min-h-screen bg-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Header />
        
        <Stats stats={stats} />

        <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl p-6 md:p-8 shadow-2xl border border-slate-700/50">
          <TodoInput onAdd={addTodo} />

          <div className="space-y-1 mb-6 min-h-[200px]">
            {todos.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-slate-500 border-2 border-dashed border-slate-700/50 rounded-xl">
                <ClipboardList size={48} className="mb-3 opacity-20" />
                <p className="text-lg">No hay tareas en esta vista</p>
                <p className="text-sm">¡Añade una nueva o cambia el filtro!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todos.map(todo => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onUpdate={updateTodo}
                  />
                ))}
              </div>
            )}
          </div>

          <Filters 
            currentFilter={filter} 
            onFilterChange={setFilter} 
            onClearCompleted={clearCompleted}
            stats={stats}
          />
        </div>

        <footer className="mt-8 text-center text-slate-500 text-xs">
          <p>© {new Date().getFullYear()} Miguel Angel Lopez & Juan Pablo Devia. Todos los derechos reservados.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;