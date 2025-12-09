export interface Todo {
  id: number;
  title: string;
  description?: string | null;
  completed: boolean;
}

export enum FilterType {
  ALL = 'ALL',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED'
}

export interface TodoStats {
  total: number;
  active: number;
  completed: number;
}