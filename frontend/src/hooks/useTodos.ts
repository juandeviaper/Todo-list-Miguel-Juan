import { useState, useEffect, useCallback } from 'react';
import { Todo, FilterType } from '../types';
import * as api from '../services/api';

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>(FilterType.ALL);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Cargar todos desde el backend
  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.getTodos();
      setTodos(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las tareas');
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (text: string) => {
    try {
      const response = await api.createTodo({ title: text });
      setTodos(prev => [response.data, ...prev]);
      setError(null);
    } catch (err) {
      setError('Error al crear la tarea');
      console.error('Error creating todo:', err);
    }
  }, []);

  const toggleTodo = useCallback(async (id: number) => {
    try {
      const response = await api.toggleTodo(id);
      setTodos(prev => prev.map(todo => 
        todo.id === id ? response.data : todo
      ));
      setError(null);
    } catch (err) {
      setError('Error al cambiar el estado');
      console.error('Error toggling todo:', err);
    }
  }, []);

  const deleteTodo = useCallback(async (id: number) => {
    try {
      await api.deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
      setError(null);
    } catch (err) {
      setError('Error al eliminar la tarea');
      console.error('Error deleting todo:', err);
    }
  }, []);

  const updateTodo = useCallback(async (id: number, newText: string) => {
    try {
      const response = await api.updateTodo(id, { title: newText });
      setTodos(prev => prev.map(todo => 
        todo.id === id ? response.data : todo
      ));
      setError(null);
    } catch (err) {
      setError('Error al actualizar la tarea');
      console.error('Error updating todo:', err);
    }
  }, []);

  const clearCompleted = useCallback(async () => {
    try {
      const completedIds = todos.filter(todo => todo.completed).map(todo => todo.id);
      await Promise.all(completedIds.map(id => api.deleteTodo(id)));
      setTodos(prev => prev.filter(todo => !todo.completed));
      setError(null);
    } catch (err) {
      setError('Error al limpiar completadas');
      console.error('Error clearing completed:', err);
    }
  }, [todos]);

  const filteredTodos = todos.filter(todo => {
    if (filter === FilterType.ACTIVE) return !todo.completed;
    if (filter === FilterType.COMPLETED) return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return {
    todos: filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    stats
  };
};