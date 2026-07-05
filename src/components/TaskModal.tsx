import { useState } from 'react';
import type { Task } from '../types/task';

type Props = {
  task: Task | null;
  onClose: () => void;
  onSave: (task: {
    title: string;
    description: string;
    creatorName: string;
    responsibleName: string;
    dueDate: string;
  }) => void;
};

export function TaskModal({ task, onClose, onSave }: Props) {
  const [title, setTitle] = useState(task?.title ?? '');
  const [description, setDescription] = useState(task?.description ?? '');
  const [creatorName, setCreatorName] = useState(task?.creator_name ?? '');
  const [responsibleName, setResponsibleName] = useState(task?.responsible_name ?? '');
  const [dueDate, setDueDate] = useState(task?.due_date ?? '');

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (!title.trim() || !creatorName.trim()) {
      alert('Izenburua eta sortzailearen izena beharrezkoak dira.');
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim(),
      creatorName: creatorName.trim(),
      responsibleName: responsibleName.trim(),
      dueDate,
    });
  }

  return (
    <div className="modalBackground">
      <form className="modal" onSubmit={handleSubmit}>
        <div className="modalHeader">
          <h2>{task ? 'Zeregina editatu' : 'Zeregin berria'}</h2>

          <button type="button" className="modalClose" onClick={onClose}>
            ×
          </button>
        </div>

        <label>
          Izenburua *
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label>
          Deskribapena
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </label>

        <div className="formGrid">
          <label>
            Sortzailea *
            <input
              value={creatorName}
              onChange={(event) => setCreatorName(event.target.value)}
            />
          </label>

          <label>
            Arduraduna
            <input
              value={responsibleName}
              onChange={(event) => setResponsibleName(event.target.value)}
            />
          </label>
        </div>

        <label>
          Epemuga
          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        </label>

        <div className="modalButtons">
          <button type="button" onClick={onClose}>
            Utzi
          </button>

          <button type="submit">
            Gorde
          </button>
        </div>
      </form>
    </div>
  );
}