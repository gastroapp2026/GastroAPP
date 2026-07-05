export type TaskStatus = 'eginbeharrak' | 'egiten' | 'eginda';

export type Task = {
  id: string;
  title: string;
  description: string | null;
  creator_name: string;
  responsible_name: string | null;
  status: TaskStatus;
  due_date: string | null;
  created_at: string;
  updated_at: string;
};

export const STATUSES: TaskStatus[] = ['eginbeharrak', 'egiten', 'eginda'];

export const STATUS_LABELS: Record<TaskStatus, string> = {
  eginbeharrak: 'Eginbeharrak',
  egiten: 'Egiten',
  eginda: 'Eginda',
};