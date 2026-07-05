import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';
import type { Task, TaskStatus } from './types/task';
import { STATUSES } from './types/task';
import { Header } from './components/Header';
import { Board } from './components/Board';
import { TaskModal } from './components/TaskModal';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) setTasks(data as Task[]);
    setLoading(false);
  }

  useEffect(() => {
    loadTasks();

    const channel = supabase
      .channel('tasks-realtime')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks' }, loadTasks)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function saveTask(payload: {
    title: string;
    description: string;
    creatorName: string;
    responsibleName: string;
    dueDate: string;
  }) {
    if (editingTask) {
      await supabase
        .from('tasks')
        .update({
          title: payload.title,
          description: payload.description || null,
          creator_name: payload.creatorName,
          responsible_name: payload.responsibleName || null,
          due_date: payload.dueDate || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', editingTask.id);
    } else {
      await supabase.from('tasks').insert({
        title: payload.title,
        description: payload.description || null,
        creator_name: payload.creatorName,
        responsible_name: payload.responsibleName || null,
        due_date: payload.dueDate || null,
        status: 'eginbeharrak',
      });
    }

    setModalOpen(false);
    setEditingTask(null);
    loadTasks();
  }

  async function updateTaskStatus(task: Task, status: TaskStatus) {
    await supabase
      .from('tasks')
      .update({
        status,
        updated_at: new Date().toISOString(),
      })
      .eq('id', task.id);

    loadTasks();
  }

  async function takeTask(task: Task, responsibleName: string) {
    await supabase
      .from('tasks')
      .update({
        responsible_name: responsibleName,
        status: 'egiten',
        updated_at: new Date().toISOString(),
      })
      .eq('id', task.id);

    loadTasks();
  }

  async function deleteTask(task: Task) {
    const ok = window.confirm('Zeregina ezabatu nahi duzu?');
    if (!ok) return;

    await supabase.from('tasks').delete().eq('id', task.id);
    loadTasks();
  }

  return (
    <main className="app">
      <Header
        onCreate={() => {
          setEditingTask(null);
          setModalOpen(true);
        }}
      />

      {loading ? (
        <p className="loading">Kargatzen...</p>
      ) : (
        <Board
          statuses={STATUSES}
          tasks={tasks}
          onStatusChange={updateTaskStatus}
          onTakeTask={takeTask}
          onDeleteTask={deleteTask}
          onEditTask={(task) => {
            setEditingTask(task);
            setModalOpen(true);
          }}
        />
      )}

      {modalOpen && (
        <TaskModal
          task={editingTask}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
          onSave={saveTask}
        />
      )}
    </main>
  );
}

export default App;