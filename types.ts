export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: number;
  subtasks: SubTask[];
}

export interface AiBreakdownResponse {
  subtasks: string[];
  priority: Priority;
}

export type FilterType = 'ALL' | 'ACTIVE' | 'COMPLETED';

export type SortType = 'DATE_NEWEST' | 'DATE_OLDEST' | 'ALPHA_AZ' | 'ALPHA_ZA';