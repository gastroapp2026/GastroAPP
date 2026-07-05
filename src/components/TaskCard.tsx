import { useState } from 'react';
import type { Task, TaskStatus } from '../types/task';

type Props = {
  task: Task;
  onStatusChange: (task: Task, status: TaskStatus) => void;
  onTakeTask: (task: Task, responsible: string) => void;
  onDeleteTask: (task: Task) => void;
  onEditTask: (task: Task) => void;
};

const MONTHS_EU = [
  'Urtarrilaren',
  'Otsailaren',
  'Martxoaren',
  'Apirilaren',
  'Maiatzaren',
  'Ekainaren',
  'Uztailaren',
  'Abuztuaren',
  'Irailaren',
  'Urriaren',
  'Azaroaren',
  'Abenduaren',
];

function formatDueDate(date: string | null) {
  if (!date) return null;

  const [year, month, day] = date.split('-').map(Number);
  if (!year || !month || !day) return date;

  return `${MONTHS_EU[month - 1]} ${day}erako`;
}

export function TaskCard({
  task,
  onStatusChange,
  onTakeTask,
  onDeleteTask,
  onEditTask,
}: Props) {
  const [descriptionOpen, setDescriptionOpen] = useState(false);

  function handleTakeTask() {
    const name = window.prompt('Nor arduratuko da?');
    if (!name || !name.trim()) return;
    onTakeTask(task, name.trim());
  }

  const dueDateText = formatDueDate(task.due_date);
  const hasDescription = Boolean(task.description && task.description.trim());

  return (
    <article className="taskCard">
      <div className="taskCardHeader">
        <div className="taskTitleRow">
          <h3>{task.title}</h3>

          {hasDescription && (
            <button
              className="descriptionButton"
              onClick={() => setDescriptionOpen(true)}
              title="Deskribapena ikusi"
            >
              🔍
            </button>
          )}
        </div>

        <div className="cardActions">
          <button
            className="iconButton"
            onClick={() => onEditTask(task)}
            title="Editatu"
          >
            ✎
          </button>

          <button
            className="iconButton deleteIcon"
            onClick={() => onDeleteTask(task)}
            title="Ezabatu"
          >
            ×
          </button>
        </div>
      </div>

      <div className="taskMeta">
        <span className="namePill creatorPill">
          {task.creator_name}
        </span>

        {task.responsible_name && (
          <span className="namePill responsiblePill">
            {task.responsible_name}
          </span>
        )}

        {dueDateText && (
          <span className="datePill">
            📅 {dueDateText}
          </span>
        )}
      </div>

      <div className="taskButtons">
        {task.status === 'eginbeharrak' && (
          <button onClick={handleTakeTask}>Hartu</button>
        )}

        {task.status === 'egiten' && (
          <>
            <button onClick={() => onStatusChange(task, 'eginbeharrak')}>
              Atzera
            </button>

            <button onClick={() => onStatusChange(task, 'eginda')}>
              Eginda
            </button>
          </>
        )}

        {task.status === 'eginda' && (
          <button onClick={() => onStatusChange(task, 'egiten')}>
            Berriro ireki
          </button>
        )}
      </div>

      {descriptionOpen && (
        <div className="descriptionOverlay">
          <div className="descriptionModal">
            <div className="descriptionModalHeader">
              <h2>Deskribapena</h2>
              <button onClick={() => setDescriptionOpen(false)}>×</button>
            </div>

            <p>{task.description}</p>
          </div>
        </div>
      )}
    </article>
  );
}