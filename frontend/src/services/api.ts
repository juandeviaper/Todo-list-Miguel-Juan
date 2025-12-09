import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface TodoAPI {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

// Todos
export const getTodos = () => api.get<TodoAPI[]>('/todos');
export const getTodoById = (id: number) => api.get<TodoAPI>(`/todos/${id}`);
export const createTodo = (todo: { title: string; description?: string }) => 
  api.post<TodoAPI>('/todos', todo);
export const updateTodo = (id: number, todo: Partial<TodoAPI>) => 
  api.put<TodoAPI>(`/todos/${id}`, todo);
export const toggleTodo = (id: number) => 
  api.patch<TodoAPI>(`/todos/${id}/toggle`);
export const deleteTodo = (id: number) => 
  api.delete(`/todos/${id}`);

export default api;
