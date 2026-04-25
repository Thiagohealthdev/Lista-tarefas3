import { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LayoutList } from 'lucide-react';
import { useTasks } from '../hooks/useTasks';
import { TaskInput } from './TaskInput';
import { TaskItem } from './TaskItem';
import { cn } from '../utils/cn';

type FilterType = 'Todas' | 'Pendentes' | 'Concluídas';

export function TaskDashboard() {
  const { tasks, addTask, toggleTask, deleteTask, updateTask } = useTasks();
  const [filter, setFilter] = useState<FilterType>('Todas');

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'Pendentes':
        return tasks.filter((t) => !t.completed);
      case 'Concluídas':
        return tasks.filter((t) => t.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  // Sort tasks: pending first, then by priority (Alta > Média > Baixa), then by creation date.
  const sortedTasks = useMemo(() => {
    return [...filteredTasks].sort((a, b) => {
      if (a.completed === b.completed) {
        const priorityScore = { Alta: 3, Média: 2, Baixa: 1 };
        if (priorityScore[a.priority] !== priorityScore[b.priority]) {
          return priorityScore[b.priority] - priorityScore[a.priority];
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return a.completed ? 1 : -1;
    });
  }, [filteredTasks]);

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-white mb-2">Bom dia, Criativo! 👋</h1>
        <p className="text-gray-400">Você tem {stats.pending} tarefas pendentes hoje.</p>
      </div>

      <TaskInput onAdd={addTask} />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex bg-panel/50 p-1 rounded-xl border border-white/5 backdrop-blur-sm w-full sm:w-auto">
          {(['Todas', 'Pendentes', 'Concluídas'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                'flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300',
                filter === f
                  ? 'bg-primary text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
              )}
            >
              {f}
              <span className="ml-2 text-xs opacity-60">
                ({f === 'Todas' ? stats.total : f === 'Pendentes' ? stats.pending : stats.completed})
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {sortedTasks.length > 0 ? (
            sortedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onUpdate={updateTask}
              />
            ))
          ) : (
            <div className="text-center py-20 px-4 glass-panel rounded-2xl flex flex-col items-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
                <LayoutList className="w-8 h-8 text-gray-500" />
              </div>
              <h3 className="text-xl font-heading text-white mb-2">Nenhuma tarefa encontrada</h3>
              <p className="text-gray-400">
                {filter === 'Todas' 
                  ? 'Adicione uma nova tarefa acima para começar.'
                  : `Você não tem tarefas ${filter.toLowerCase()}.`}
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
