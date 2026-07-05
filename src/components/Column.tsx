import type { Task, TaskStatus } from '../types/task';
import { TaskCard } from './TaskCard';

type Props = {
  title: string;
  tasks: Task[];
  onStatusChange: (task: Task, status: TaskStatus) => void;
  onTakeTask: (task: Task, responsible: string) => void;
  onDeleteTask: (task: Task) => void;
  onEditTask: (task: Task) => void;
};

export function Column({
  title,
  tasks,
  onStatusChange,
  onTakeTask,
  onDeleteTask,
  onEditTask,
}: Props) {
  return (
    <section className="column">
      <div className="columnHeader">
        <h2>{title}</h2>
        <span>{tasks.length}</span>
      </div>

      {tasks.length === 0 ? (
        <div className="emptyColumn">Ez dago zereginik</div>
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onStatusChange={onStatusChange}
            onTakeTask={onTakeTask}
            onDeleteTask={onDeleteTask}
            onEditTask={onEditTask}
          />
        ))
      )}
    </section>
  );
}