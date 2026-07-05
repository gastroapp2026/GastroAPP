import type { Task, TaskStatus } from '../types/task';
import { STATUS_LABELS } from '../types/task';
import { Column } from './Column';

type Props = {
  statuses: TaskStatus[];
  tasks: Task[];
  onStatusChange: (task: Task, status: TaskStatus) => void;
  onTakeTask: (task: Task, responsible: string) => void;
  onDeleteTask: (task: Task) => void;
  onEditTask: (task: Task) => void;
};

export function Board({
  statuses,
  tasks,
  onStatusChange,
  onTakeTask,
  onDeleteTask,
  onEditTask,
}: Props) {
  return (
    <section className="board">
      {statuses.map((status) => (
        <Column
          key={status}
          title={STATUS_LABELS[status]}
          tasks={tasks
            .filter((task) => task.status === status)
            .sort((a, b) => {
                if (!a.due_date && !b.due_date) return 0;
                if (!a.due_date) return 1;
                if (!b.due_date) return -1;

                return a.due_date.localeCompare(b.due_date);
            })}
          onStatusChange={onStatusChange}
          onTakeTask={onTakeTask}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </section>
  );
}